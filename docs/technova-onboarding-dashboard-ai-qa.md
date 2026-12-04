# TechNova onboarding, dashboard and AI consolidation — Preview QA

## Signup and onboarding
- Start a fresh email signup and confirm the email address.
- Confirm the email link opens `/pages/onboarding.html` and the signup nonce is retained.
- Verify an unrelated account already signed in in the same browser cannot complete onboarding for this signup.
- Complete onboarding with a display name, a profile picture, a short bio and a referral-source answer.
- Verify the profile row contains the display name, avatar URL and bio; verify referral source and completion timestamp are in that user's Auth user metadata.
- Verify the dashboard opens after completion and the welcome email is delivered to the newly confirmed account email.
- Verify an ordinary sign-in, existing account session or repeated dashboard visit does not send another welcome email.
- Test an unsupported/oversized image and confirm the form reports a helpful error without losing other fields.
- Confirm the existing signup confirmation email still arrives and existing OAuth sign-in flows are unchanged.

## Dashboard and Desktop
- Check dashboard layout at desktop and mobile widths.
- Confirm the hero actions, quick open, personalisation controls, widget visibility, pinned links, search, events and account widgets still work.
- Confirm the former embedded legacy AI widget is removed and the main AI link opens the consolidated assistant.
- Confirm the old Desktop entry is gone and the former Desktop URL redirects to the dashboard.

## Consolidated AI page
- Open `/pages/ai-assistant.html` and confirm the Cloudflare Workers AI assistant loads.
- Test a new chat, existing chat history, project switching, saved memories, preferences, attachments, image understanding, dataset analysis, exports, Stop, and account cloud sync.
- Open the former `technova-ai.html` URL and confirm it redirects to `ai-assistant.html`.
- Confirm the legacy wordbank assistant is no longer displayed or loaded.

## Scope
- No Supabase migration, schema, RLS, database policy, Worker, secret, billing, or Production configuration change.
- PR is stacked on PR #68 and must be reviewed after PR #68 is merged; no merge or Production deployment is performed here.
