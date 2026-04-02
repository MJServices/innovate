-- Migration: 20260311055700_calendar_integration.sql
-- Description: Adds tables for calendar connections and external events for Module 5.

-- Create table for external calendar connections
CREATE TABLE IF NOT EXISTS public.calendar_connections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    provider TEXT NOT NULL CHECK (provider IN ('google', 'outlook')),
    email TEXT NOT NULL,
    access_token TEXT,
    refresh_token TEXT,
    expires_at TIMESTAMPTZ,
    sync_status TEXT DEFAULT 'idle',
    last_synced_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create table for external events (synced from Google/Outlook)
CREATE TABLE IF NOT EXISTS public.external_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    connection_id UUID REFERENCES public.calendar_connections(id) ON DELETE CASCADE,
    external_id TEXT NOT NULL, -- The ID from Google/Outlook
    title TEXT NOT NULL,
    description TEXT,
    location TEXT,
    start_at TIMESTAMPTZ NOT NULL,
    end_at TIMESTAMPTZ NOT NULL,
    all_day BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE(profile_id, external_id)
);

-- RLS for calendar_connections
ALTER TABLE public.calendar_connections ENABLE ROW LEVEL SECURITY;

DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can view their own calendar connections') THEN
        CREATE POLICY "Users can view their own calendar connections" ON public.calendar_connections FOR SELECT USING (auth.uid() = profile_id);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can insert their own calendar connections') THEN
        CREATE POLICY "Users can insert their own calendar connections" ON public.calendar_connections FOR INSERT WITH CHECK (auth.uid() = profile_id);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can update their own calendar connections') THEN
        CREATE POLICY "Users can update their own calendar connections" ON public.calendar_connections FOR UPDATE USING (auth.uid() = profile_id);
    END IF;
END $$;

-- RLS for external_events
ALTER TABLE public.external_events ENABLE ROW LEVEL SECURITY;

DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can view their own external events') THEN
        CREATE POLICY "Users can view their own external events" ON public.external_events FOR SELECT USING (auth.uid() = profile_id);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can insert their own external events') THEN
        CREATE POLICY "Users can insert their own external events" ON public.external_events FOR INSERT WITH CHECK (auth.uid() = profile_id);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can update their own external events') THEN
        CREATE POLICY "Users can update their own external events" ON public.external_events FOR UPDATE USING (auth.uid() = profile_id);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can delete their own external events') THEN
        CREATE POLICY "Users can delete their own external events" ON public.external_events FOR DELETE USING (auth.uid() = profile_id);
    END IF;
END $$;

-- Updated at triggers
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS set_updated_at_calendar_connections ON public.calendar_connections;
CREATE TRIGGER set_updated_at_calendar_connections
    BEFORE UPDATE ON public.calendar_connections
    FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

DROP TRIGGER IF EXISTS set_updated_at_external_events ON public.external_events;
CREATE TRIGGER set_updated_at_external_events
    BEFORE UPDATE ON public.external_events
    FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
