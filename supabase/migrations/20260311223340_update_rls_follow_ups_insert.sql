-- Allow hosts to insert follow-up records for meetings they host
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Hosts can insert meeting follow-ups') THEN
        CREATE POLICY "Hosts can insert meeting follow-ups" ON public.follow_ups 
          FOR INSERT WITH CHECK (EXISTS (SELECT 1 FROM public.meetings WHERE id = meeting_id AND host_id = auth.uid()));
    END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Hosts can update meeting follow-ups') THEN
        CREATE POLICY "Hosts can update meeting follow-ups" ON public.follow_ups 
          FOR UPDATE USING (EXISTS (SELECT 1 FROM public.meetings WHERE id = meeting_id AND host_id = auth.uid()));
    END IF;
END $$;
