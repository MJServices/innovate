-- Add meeting_type to meetings table for Adaptive Synthesis (Module 15)
ALTER TABLE public.meetings ADD COLUMN IF NOT EXISTS meeting_type TEXT DEFAULT 'General';

-- Add generated_by_perspective to summaries to track the context
ALTER TABLE public.summaries ADD COLUMN IF NOT EXISTS perspective TEXT DEFAULT 'Executive';
