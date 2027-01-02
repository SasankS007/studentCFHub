# studentResourceHub

## Demo bypass and later removal

Local work stays in demo mode while `VITE_DEMO_AUTH=true`, or while `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are missing. In that mode any email signs in.

To remove the demo bypass later:

1. Set `VITE_DEMO_AUTH=false`.
2. Require `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
3. Delete the mock branch in `src/auth/AuthContext.tsx`.
4. Remove the demo copy on the login page.

`supabase/tamu-email-allowlist.sql` still has to be applied in the Supabase project. After that SQL is applied, enable the Before User Created hook `public.hook_restrict_signup_to_tamu_email`.
