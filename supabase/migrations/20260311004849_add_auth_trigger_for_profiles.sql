-- Trigger to automatically create a profile and organization (if needed) when a user signs up.

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
    target_org_id UUID;
BEGIN
    -- 1. Determine Organization
    -- If organization name is provided in metadata, find or create it.
    IF (new.raw_user_meta_data->>'organization') IS NOT NULL THEN
        -- Link to existing org with same name, or create new one
        INSERT INTO public.organizations (name)
        VALUES (new.raw_user_meta_data->>'organization')
        ON CONFLICT (slug) DO NOTHING; -- Slug might be null or we need slug generation
        
        SELECT id INTO target_org_id 
        FROM public.organizations 
        WHERE name = (new.raw_user_meta_data->>'organization')
        LIMIT 1;
        
        -- If still not found (unlikely), create it without slug check
        IF target_org_id IS NULL THEN
            INSERT INTO public.organizations (name)
            VALUES (new.raw_user_meta_data->>'organization')
            RETURNING id INTO target_org_id;
        END IF;
    END IF;

    -- 2. Create Profile
    INSERT INTO public.profiles (id, org_id, full_name, avatar_url)
    VALUES (
        new.id,
        target_org_id,
        new.raw_user_meta_data->>'full_name',
        new.raw_user_meta_data->>'avatar_url'
    );
    
    RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger execution
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
