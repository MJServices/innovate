-- Add unique constraint to meeting_id in transcripts table
ALTER TABLE public.transcripts 
ADD CONSTRAINT transcripts_meeting_id_key UNIQUE (meeting_id);
