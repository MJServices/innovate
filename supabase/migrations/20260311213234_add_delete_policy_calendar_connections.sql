-- Add DELETE policy for calendar_connections
ALTER TABLE public.calendar_connections ENABLE ROW LEVEL SECURITY;

DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can delete their own calendar connections') THEN
        CREATE POLICY "Users can delete their own calendar connections" ON public.calendar_connections 
        FOR DELETE USING (auth.uid() = profile_id);
    END IF;
END $$;
