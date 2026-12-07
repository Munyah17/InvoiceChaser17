-- Free trial period: every new account gets 30 days of full access,
-- after which a paid plan is required to keep using the app.

-- 1. Add trial_ends_at to profiles
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS trial_ends_at TIMESTAMPTZ;

-- 2. New signups start their 30-day trial at registration.
--    (Role still never comes from user metadata — see stabilization repair.)
CREATE OR REPLACE FUNCTION public.handle_new_user_profile()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, name, full_name, email, role, plan, trial_ends_at, created_at, updated_at)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'full_name',
    NEW.email,
    'user',
    'free',
    NOW() + INTERVAL '30 days',
    NOW(), NOW()
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

-- 3. Existing accounts get a fresh 30-day window from deploy date,
--    so current free users aren't cut off without warning.
UPDATE public.profiles
SET trial_ends_at = NOW() + INTERVAL '30 days'
WHERE trial_ends_at IS NULL;
