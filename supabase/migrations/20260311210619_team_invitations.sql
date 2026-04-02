-- Team Invitations Migration
-- Supporting Module 2: ORG (Organization Management)

-- 1. INVITATIONS TABLE
CREATE TABLE IF NOT EXISTS public.invitations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  org_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  role TEXT DEFAULT 'Member' CHECK (role IN ('Admin', 'Member', 'Guest')),
  inviter_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  status TEXT DEFAULT 'Pending' CHECK (status IN ('Pending', 'Accepted', 'Expired', 'Revoked')),
  token TEXT UNIQUE DEFAULT encode(gen_random_bytes(32), 'hex'),
  expires_at TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '7 days'),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. ROW LEVEL SECURITY (RLS)
ALTER TABLE public.invitations ENABLE ROW LEVEL SECURITY;

-- Admins can view/manage invitations for their organization
CREATE POLICY "Admins can manage invitations" ON public.invitations
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() 
      AND org_id = invitations.org_id 
      AND role = 'Admin'
    )
  );

-- Users can view invitations sent to their email
CREATE POLICY "Users can view own invitations" ON public.invitations
  FOR SELECT USING (email = (SELECT email FROM auth.users WHERE id = auth.uid()));

-- 3. UPDATED_AT TRIGGER
CREATE TRIGGER update_invitations_updated_at 
BEFORE UPDATE ON public.invitations 
FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
