-- Shorten the free trial from 30 days to 14 days.
-- Safe to run whether or not 20261207_free_trial.sql was already applied:
-- the trigger is replaced and any still-active free trial is reset to a
-- fresh 14-day window. Already-expired trials stay expired.

-- 1. New signups get 14 days.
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
    NOW() + INTERVAL '14 days',
    NOW(), NOW()
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

-- 2. Free users with a trial still running (or none set) get a fresh
--    14-day window from deploy date. Paid plans and expired trials
--    are untouched.
UPDATE public.profiles
SET trial_ends_at = NOW() + INTERVAL '14 days'
WHERE (plan IS NULL OR plan = 'free')
  AND (trial_ends_at IS NULL OR trial_ends_at > NOW());
