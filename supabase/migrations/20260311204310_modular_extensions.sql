-- MeetFlow Modular Extensions v1.1
-- Supporting Modules 12, 15, 17, 18, 19
-- Aligned with SRS v1.0 and Modular Features Document

-- 1. FOLLOW-UP LOGS (Module 12: AFD)
-- Tracks the automated dispatch of email summaries and calendar updates.
CREATE TABLE IF NOT EXISTS public.follow_ups (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  meeting_id UUID REFERENCES public.meetings(id) ON DELETE CASCADE,
  recipient_email TEXT NOT NULL,
  type TEXT CHECK (type IN ('Email', 'Calendar')),
  status TEXT DEFAULT 'Pending' CHECK (status IN ('Pending', 'Sent', 'Failed')),
  error_message TEXT,
  sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. NOTIFICATIONS (Module 15: SNS)
-- Centralized system for reminders, AI insights, and overdue alerts.
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL, -- Reminder, Alert, AI_Insight, Digest
  title TEXT NOT NULL,
  content TEXT,
  link_url TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. INVOICES (Module 17: IFN)
-- Tracks financial transactions and invoice generation for billing integrity.
CREATE TABLE IF NOT EXISTS public.invoices (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  org_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  subscription_id UUID REFERENCES public.subscriptions(id) ON DELETE SET NULL,
  amount_due NUMERIC(10, 2) NOT NULL,
  currency TEXT DEFAULT 'USD',
  status TEXT DEFAULT 'Draft' CHECK (status IN ('Draft', 'Open', 'Paid', 'Void', 'Uncollectible')),
  due_date TIMESTAMPTZ,
  paid_at TIMESTAMPTZ,
  stripe_invoice_id TEXT,
  invoice_pdf_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. PILOT PROGRAM CONFIGURATIONS (Module 18: PPC)
-- Manages organization-specific trial periods and feature access.
CREATE TABLE IF NOT EXISTS public.pilot_configs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  org_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE UNIQUE,
  trial_start_at TIMESTAMPTZ DEFAULT NOW(),
  trial_end_at TIMESTAMPTZ NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  max_participants_per_meeting INTEGER DEFAULT 50,
  features_enabled JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. ONBOARDING CHECKLISTS (Module 19: OSW)
-- Tracks user progress through the onboarding wizard (NFR-U2).
CREATE TABLE IF NOT EXISTS public.onboarding_checklists (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE UNIQUE,
  steps_completed JSONB DEFAULT '{}'::jsonb, -- e.g. {"profile_setup": true, "calendar_sync": false}
  is_onboarding_complete BOOLEAN DEFAULT FALSE,
  last_step_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. ROW LEVEL SECURITY (RLS)
ALTER TABLE public.follow_ups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pilot_configs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.onboarding_checklists ENABLE ROW LEVEL SECURITY;

-- Policies for Follow-ups (accessible by host of the meeting)
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Hosts can view meeting follow-ups') THEN
        CREATE POLICY "Hosts can view meeting follow-ups" ON public.follow_ups 
          FOR SELECT USING (EXISTS (SELECT 1 FROM public.meetings WHERE id = meeting_id AND host_id = auth.uid()));
    END IF;
END $$;

-- Policies for Notifications
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can view and update own notifications') THEN
        CREATE POLICY "Users can view and update own notifications" ON public.notifications 
          FOR ALL USING (profile_id = auth.uid());
    END IF;
END $$;

-- Policies for Invoices (accessible by org members)
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Org members can view invoices') THEN
        CREATE POLICY "Org members can view invoices" ON public.invoices 
          FOR SELECT USING (org_id IN (SELECT org_id FROM public.profiles WHERE id = auth.uid()));
    END IF;
END $$;

-- Policies for Pilot Configs
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Org members can view pilot config') THEN
        CREATE POLICY "Org members can view pilot config" ON public.pilot_configs 
          FOR SELECT USING (org_id IN (SELECT org_id FROM public.profiles WHERE id = auth.uid()));
    END IF;
END $$;

-- Policies for Onboarding Checklists
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can manage own onboarding checklist') THEN
        CREATE POLICY "Users can manage own onboarding checklist" ON public.onboarding_checklists 
          FOR ALL USING (profile_id = auth.uid());
    END IF;
END $$;

-- 7. TRIGGERS FOR UPDATED_AT
CREATE TRIGGER set_updated_at_follow_ups BEFORE UPDATE ON public.follow_ups FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER set_updated_at_notifications BEFORE UPDATE ON public.notifications FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER set_updated_at_invoices BEFORE UPDATE ON public.invoices FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER set_updated_at_pilot_configs BEFORE UPDATE ON public.pilot_configs FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER set_updated_at_onboarding_checklists BEFORE UPDATE ON public.onboarding_checklists FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
