-- Migration: 20260311213412_setup_recordings_storage.sql
-- Description: Sets up Supabase Storage bucket for meeting recordings and RLS policies.

-- 1. Create the bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('meeting-recordings', 'meeting-recordings', false)
ON CONFLICT (id) DO NOTHING;

-- 2. Set up RLS for the bucket
-- Allow meeting hosts to upload recordings to their meeting-specific folders
CREATE POLICY "Hosts can upload meeting recordings"
ON storage.objects FOR INSERT
WITH CHECK (
    bucket_id = 'meeting-recordings' AND
    (storage.foldername(name))[1] IN (
        SELECT id::text FROM public.meetings WHERE host_id = auth.uid()
    )
);

-- Allow meeting participants and hosts to read recordings
CREATE POLICY "Meeting participants can view recordings"
ON storage.objects FOR SELECT
USING (
    bucket_id = 'meeting-recordings' AND
    (storage.foldername(name))[1] IN (
        SELECT id::text FROM public.meetings WHERE host_id = auth.uid()
    )
);

-- NOTE: In a full implementation, we would also check participants table for access.
-- For now, host-only access is a safe starting point for secure recording.
