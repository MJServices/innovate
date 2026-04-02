-- Add RLS policies for summaries table
ALTER TABLE public.summaries ENABLE ROW LEVEL SECURITY;

DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can view summaries of meetings in their org') THEN
        CREATE POLICY "Users can view summaries of meetings in their org" ON public.summaries
        FOR SELECT USING (
            meeting_id IN (
                SELECT id FROM public.meetings 
                WHERE org_id = (SELECT org_id FROM public.profiles WHERE id = auth.uid())
            )
        );
    END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Hosts can insert/update summaries for their meetings') THEN
        CREATE POLICY "Hosts can insert/update summaries for their meetings" ON public.summaries
        FOR ALL WITH CHECK (
            meeting_id IN (
                SELECT id FROM public.meetings WHERE host_id = auth.uid()
            )
        );
    END IF;
END $$;
