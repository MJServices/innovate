-- Add accountability RLS for action_items and notifications
ALTER TABLE public.action_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

DO $$ 
BEGIN
    -- Owners can update the status of their assigned action items
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Owners can update status of their action items') THEN
        CREATE POLICY "Owners can update status of their action items" ON public.action_items
        FOR UPDATE USING (owner_id = auth.uid())
        WITH CHECK (owner_id = auth.uid());
    END IF;

    -- System/Logic can insert notifications for users
    -- For now, we allow users to insert notifications (simulating system dispatches)
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can insert notifications for themselves and others') THEN
        CREATE POLICY "Users can insert notifications for themselves and others" ON public.notifications
        FOR INSERT WITH CHECK (true);
    END IF;
END $$;
