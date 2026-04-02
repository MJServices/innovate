-- Migration: Add job_title and department to profiles
-- Purpose: Support detailed onboarding data persistence

ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS job_title TEXT,
ADD COLUMN IF NOT EXISTS department TEXT;

-- Update RLS to ensure these are selectable and updatable
-- (Assuming existing policies allow access to profiles columns)
