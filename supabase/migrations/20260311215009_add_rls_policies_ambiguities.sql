-- Add RLS policies for ambiguities table
ALTER TABLE public.ambiguities ENABLE ROW LEVEL SECURITY;

DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can view ambiguities of their org meetings') THEN
        CREATE POLICY "Users can view ambiguities of their org meetings" ON public.ambiguities
        FOR SELECT USING (
            meeting_id IN (
                SELECT id FROM public.meetings 
                WHERE org_id = (SELECT org_id FROM public.profiles WHERE id = auth.uid())
            )
        );
    END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Hosts can insert ambiguities for their meetings') THEN
        CREATE POLICY "Hosts can insert ambiguities for their meetings" ON public.ambiguities
        FOR INSERT WITH CHECK (
            meeting_id IN (
                SELECT id FROM public.meetings WHERE host_id = auth.uid()
            )
        );
    END IF;
END $$;
