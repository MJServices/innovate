-- Add RLS policies for decisions table
ALTER TABLE public.decisions ENABLE ROW LEVEL SECURITY;

DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Org members can view decisions') THEN
        CREATE POLICY "Org members can view decisions" ON public.decisions
        FOR SELECT USING (
            meeting_id IN (
                SELECT id FROM public.meetings 
                WHERE org_id = (SELECT org_id FROM public.profiles WHERE id = auth.uid())
            )
        );
    END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Hosts can insert decisions for their meetings') THEN
        CREATE POLICY "Hosts can insert decisions for their meetings" ON public.decisions
        FOR INSERT WITH CHECK (
            meeting_id IN (
                SELECT id FROM public.meetings WHERE host_id = auth.uid()
            )
        );
    END IF;
END $$;
