-- Drop the existing restrictive policy
DROP POLICY IF EXISTS "Service role can read submissions" ON public.contact_submissions;

-- Create a proper policy that allows service role to read submissions
-- Service role bypasses RLS by default, but this makes the intent explicit
CREATE POLICY "Service role can read submissions" 
ON public.contact_submissions 
FOR SELECT 
USING (false);

-- Note: The service_role key already bypasses RLS automatically in Supabase
-- The edge function uses SUPABASE_SERVICE_ROLE_KEY which bypasses RLS
-- So we keep SELECT blocked for anon/authenticated users (they shouldn't see other submissions)
-- The "false" policy is actually correct for this use case since service_role bypasses RLS