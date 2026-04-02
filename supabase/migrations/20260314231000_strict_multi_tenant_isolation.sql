-- Multi-Tenant Isolation Migration (Module 16)
-- Denormalize org_id and standardize RLS policies

-- 1. Add org_id to related tables
ALTER TABLE public.transcripts ADD COLUMN IF NOT EXISTS org_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE;
ALTER TABLE public.summaries ADD COLUMN IF NOT EXISTS org_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE;
ALTER TABLE public.decisions ADD COLUMN IF NOT EXISTS org_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE;
ALTER TABLE public.action_items ADD COLUMN IF NOT EXISTS org_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE;
ALTER TABLE public.ambiguities ADD COLUMN IF NOT EXISTS org_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE;

-- 2. Backfill org_id from meetings
UPDATE public.transcripts t SET org_id = m.org_id FROM public.meetings m WHERE t.meeting_id = m.id AND t.org_id IS NULL;
UPDATE public.summaries s SET org_id = m.org_id FROM public.meetings m WHERE s.meeting_id = m.id AND s.org_id IS NULL;
UPDATE public.decisions d SET org_id = m.org_id FROM public.meetings m WHERE d.meeting_id = m.id AND d.org_id IS NULL;
UPDATE public.action_items a SET org_id = m.org_id FROM public.meetings m WHERE a.meeting_id = m.id AND a.org_id IS NULL;
UPDATE public.ambiguities am SET org_id = m.org_id FROM public.meetings m WHERE am.meeting_id = m.id AND am.org_id IS NULL;

-- 3. Standardized RLS Policies using a secure function
CREATE OR REPLACE FUNCTION public.get_auth_org_id()
RETURNS UUID AS $$
    SELECT org_id FROM public.profiles WHERE id = auth.uid();
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- 4. Enable RLS and apply isolation policies
DO $$ 
DECLARE
    t text;
BEGIN
    FOR t IN 
        SELECT table_name 
        FROM information_schema.tables 
        WHERE table_schema = 'public' 
        AND table_name IN ('meetings', 'transcripts', 'summaries', 'decisions', 'action_items', 'ambiguities', 'activity_log', 'subscriptions')
    LOOP
        EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
        
        -- Drop old policies if they exist (clean slate for isolation)
        EXECUTE format('DROP POLICY IF EXISTS "Isolation Policy" ON public.%I', t);
        
        -- Apply strict isolation policy: Only members of the same org can see/modify data
        EXECUTE format('CREATE POLICY "Isolation Policy" ON public.%I FOR ALL USING (org_id = public.get_auth_org_id())', t);
    END LOOP;
END $$;

-- 5. Special Case: Profiles (Users can see members of their own org)
DROP POLICY IF EXISTS "Profiles are viewable by org members" ON public.profiles;
CREATE POLICY "Profiles isolation" ON public.profiles 
FOR SELECT USING (org_id = public.get_auth_org_id());

-- 6. Trigger to automatically set org_id from profiles on insert if not provided
CREATE OR REPLACE FUNCTION public.set_org_id_on_insert()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.org_id IS NULL THEN
        NEW.org_id := public.get_auth_org_id();
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DO $$ 
DECLARE
    t text;
BEGIN
    FOR t IN 
        SELECT table_name 
        FROM information_schema.tables 
        WHERE table_schema = 'public' 
        AND table_name IN ('meetings', 'transcripts', 'summaries', 'decisions', 'action_items', 'ambiguities', 'activity_log', 'subscriptions', 'notifications')
    LOOP
        EXECUTE format('DROP TRIGGER IF EXISTS set_org_id_trigger ON public.%I', t);
        EXECUTE format('CREATE TRIGGER set_org_id_trigger BEFORE INSERT ON public.%I FOR EACH ROW EXECUTE PROCEDURE public.set_org_id_on_insert()', t);
    END LOOP;
END $$;
