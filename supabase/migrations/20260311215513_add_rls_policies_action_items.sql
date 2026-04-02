-- Add RLS policies for action_items table
ALTER TABLE public.action_items ENABLE ROW LEVEL SECURITY;

DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can view action items for meetings they can access') THEN
        CREATE POLICY "Users can view action items for meetings they can access" ON public.action_items
        FOR SELECT USING (
            meeting_id IN (
                SELECT id FROM public.meetings 
                WHERE org_id = (SELECT org_id FROM public.profiles WHERE id = auth.uid())
            )
        );
    END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Hosts can insert action items for their meetings') THEN
        CREATE POLICY "Hosts can insert action items for their meetings" ON public.action_items
        FOR INSERT WITH CHECK (
            meeting_id IN (
                SELECT id FROM public.meetings WHERE host_id = auth.uid()
            )
        );
    END IF;

    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Owners and hosts can update action items') THEN
        CREATE POLICY "Owners and hosts can update action items" ON public.action_items
        FOR UPDATE USING (
            owner_id = auth.uid() OR
            meeting_id IN (SELECT id FROM public.meetings WHERE host_id = auth.uid())
        );
    END IF;
END $$;
