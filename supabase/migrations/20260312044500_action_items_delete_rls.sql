-- Add deletion policy for action items (Module 14)
DO $$ 
BEGIN
    -- Owners can delete their assigned action items
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Owners can delete their action items') THEN
        CREATE POLICY "Owners can delete their action items" ON public.action_items
        FOR DELETE USING (owner_id = auth.uid());
    END IF;

    -- Meeting hosts can delete any action item associated with their meeting
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Hosts can delete action items in their meetings') THEN
        CREATE POLICY "Hosts can delete action items in their meetings" ON public.action_items
        FOR DELETE USING (
            EXISTS (
                SELECT 1 FROM public.meetings 
                WHERE public.meetings.id = public.action_items.meeting_id 
                AND public.meetings.host_id = auth.uid()
            )
        );
    END IF;
END $$;
