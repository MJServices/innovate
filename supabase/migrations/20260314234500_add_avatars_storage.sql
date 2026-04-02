-- Migration: Setup Avatars Storage & Profile Timezone
-- Purpose: Support profile photo uploads and full data persistence

-- 1. Add timezone to profiles if it doesn't exist
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS timezone TEXT DEFAULT 'PST';

-- 2. Create 'avatars' storage bucket if it doesn't exist
-- Note: inserting into storage.buckets if using local/self-hosted or certain envs, 
-- but for many managed Supabase setups, this is handled via UI or specific SQL commands.
-- We'll use the standard SQL approach for buckets.
INSERT INTO storage.buckets (id, name, public)
VALUES ('avatars', 'avatars', true)
ON CONFLICT (id) DO NOTHING;

-- 3. Set up Storage Policies for 'avatars' bucket
-- Allow public read access
CREATE POLICY "Public Access" 
ON storage.objects FOR SELECT 
USING ( bucket_id = 'avatars' );

-- Allow authenticated users to upload their own avatar
CREATE POLICY "Authenticated Upload" 
ON storage.objects FOR INSERT 
WITH CHECK ( 
  bucket_id = 'avatars' 
  AND auth.role() = 'authenticated'
);

-- Allow users to update their own avatar
CREATE POLICY "User Update" 
ON storage.objects FOR UPDATE 
USING ( bucket_id = 'avatars' AND auth.uid()::text = owner::text );

-- Allow users to delete their own avatar
CREATE POLICY "User Delete" 
ON storage.objects FOR DELETE 
USING ( bucket_id = 'avatars' AND auth.uid()::text = owner::text );
