# Demo content and staff inbox — Aung Myint Mo Private High School

## Demo-only content

This repository currently contains synthetic preview details so the website can be reviewed as a complete design. The visible demo banner must remain enabled until the school approves every item. Sample contact details, sample class levels and sample enquiry records are not official information.

Sample staff reference email: \`school-admin@example.invalid\`. This address is intentionally non-deliverable and is not a Supabase account. Do not use it to sign in or expect email delivery.

## Staff inbox

Open the site footer and select **Staff access**. The sample inbox preview demonstrates the screen without reading or writing database records.

For live access:
1. Add \`VITE_SUPABASE_URL\` and \`VITE_SUPABASE_PUBLISHABLE_KEY\` to the site's runtime environment. The publishable key may be used in the browser; never use a secret or service-role key in frontend code.
2. Create/invite the school's real authorised staff user in Supabase Authentication.
3. In the Supabase SQL Editor, assign that Auth user's UUID to the \`school\` site key. Example (replace the email with a real verified owner address):

   \`\`\`sql
   insert into public.client_site_admins (user_id, site_key)
   select id, 'school'
   from auth.users
   where email = 'real-school-owner@example.com'
   on conflict do nothing;
   \`\`\`

4. The staff member signs in from the site's Staff access panel. The dashboard checks the assignment before loading the inbox; database RLS is the final access boundary.

The sample owner email above is a placeholder only. Do not create accounts with \`.invalid\` domains.

## Important launch gaps

- Email notifications are not configured. A stored enquiry does not automatically notify the school. A verified sender domain and email-provider API key are required before adding notifications.
- CAPTCHA and server-side rate limiting are not yet active.
- The website currently uses one shared Supabase project with separate tables and site-scoped row-level policies. It is not a separate database project for each client.
- Keep Vercel deployments paused until the owner approves the final content and release.
- Before launch, replace all sample information, approve a privacy notice and retention policy, verify safeguarding/data-minimisation requirements for student information, and test actual form submissions and staff access.

## Sample customer enquiry fields

Parent/guardian, optional student name, phone, class/level of interest, preferred contact method, question and consent. Avoid collecting additional child information unless the school establishes a clear need and lawful process.
