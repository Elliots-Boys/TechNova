# TechNova automatic welcome email — PR QA

## Scope
- Adds a same-origin Cloudflare Pages Function at `/api/welcome-email`.
- Uses the signed-in user's Supabase access token to verify the account server-side.
- Sends the existing `welcome` template through the existing `technova-email` Worker and Brevo.
- Does not expose the email API key to browser JavaScript.
- Does not change the Worker, Supabase project settings, database schema, RLS, auth hooks, or existing signup/confirmation email flow.

## Required Cloudflare Pages Preview configuration
Before testing the Preview deployment, add the following **secret** to the Cloudflare Pages project `technova` under Settings → Variables and Secrets → Preview:

- `TECHNOVA_EMAIL_API_KEY`: the same value currently configured as the `TECHNOVA_EMAIL_API_KEY` secret on the `technova-email` Worker.

Do not put this key in repository files, browser code, or chat. Do not add it to the Production environment as part of this PR. Production configuration should only be added when the user separately approves the production rollout.

The Worker URL and Supabase public project configuration are already defined in the Pages Function. No new Worker deployment or Supabase migration is required.

## Preview test
1. Wait for the Cloudflare Pages Preview build to finish.
2. Add the Preview-only secret above.
3. Create a fresh test account on the Preview site using an email address you can access.
4. Complete the normal Supabase email-confirmation process.
5. Confirm the user reaches the normal TechNova destination and receives one branded **Welcome to TechNova** email.
6. Refresh the page and navigate between pages while signed in. No second welcome email should be sent.
7. Sign out and sign back into the same account. No second welcome email should be sent.
8. Check the Pages Function logs if no email arrives. A missing Preview secret returns a clear configuration error; the existing Supabase confirmation email should continue to work independently.
9. Confirm existing password login, signup validation, hCaptcha and OAuth sign-in still work.

## Behaviour and limitations
- The client listens for Supabase `INITIAL_SESSION` and `SIGNED_IN`, so it can handle both an email-confirmation redirect and supported OAuth sign-ins.
- The server verifies the access token against Supabase Auth and only sends to the verified email address on the authenticated account.
- Accounts older than seven days are skipped. This prevents existing members from receiving a welcome email just because they sign in after the feature is deployed.
- A per-user Auth metadata marker prevents normal repeat sends. The marker is set to `sending` before delivery and `sent` after successful delivery. This avoids a database migration; it is best-effort idempotency rather than a transactional database lock.
- If the Pages Function is interrupted after Brevo accepts the email but before the final marker is saved, a later retry may be possible after the sending lock expires. Check logs before manually retrying in that rare case.
- A failed delivery is marked as failed and can be retried on a later sign-in.
- The API key exists only in Cloudflare Pages Function environment variables and the existing Worker secret. It is never sent to the browser.
- No merge or Production deployment is performed by this PR.


## Welcome email identity regression test

- Sign up with a new email address while another TechNova account is already signed in in the same browser.
- Confirm the new account using its confirmation email.
- Verify that the welcome email is addressed only to the newly registered and confirmed account email.
- Verify that no welcome email is sent to the previously signed-in account.
- Verify that a normal visit or sign-in without the signup confirmation nonce does not call the welcome-email endpoint.
- The signup nonce is generated per signup, stored in that new user's Auth user metadata, carried through the confirmation redirect, and checked against both the authenticated session metadata and server-verified Supabase user metadata.
- Preview and Production use the same configured Supabase project unless explicitly configured otherwise. Do not merge this PR to test the flow.
