CREATE TYPE participant_status AS ENUM ('Invited', 'Accepted', 'Declined', 'Joined', 'Left');

CREATE TABLE meeting_participants (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  meeting_id UUID REFERENCES meetings(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  status participant_status DEFAULT 'Invited',
  joined_at TIMESTAMPTZ,
  left_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(meeting_id, user_id)
);

ALTER TABLE meeting_participants ENABLE ROW LEVEL SECURITY;

-- Everyone in the org can see the participants of a meeting
CREATE POLICY "Users can view participants in their org meetings" ON meeting_participants
  FOR SELECT USING (
    meeting_id IN (
        SELECT id FROM meetings 
        WHERE org_id = (SELECT org_id FROM profiles WHERE id = auth.uid())
    )
  );

-- Hosts can add people
CREATE POLICY "Hosts can insert participants" ON meeting_participants
  FOR INSERT WITH CHECK (
    meeting_id IN (
        SELECT id FROM meetings WHERE host_id = auth.uid()
    )
  );

-- Users can accept/decline or update their own status
CREATE POLICY "Users can update their own participant status" ON meeting_participants
  FOR UPDATE USING (user_id = auth.uid());

CREATE TRIGGER update_mp_updated_at BEFORE UPDATE ON meeting_participants FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- Enable realtime for this table so pop-ups can work
begin;
  drop publication if exists supabase_realtime;
  create publication supabase_realtime;
commit;
alter publication supabase_realtime add table meeting_participants;
