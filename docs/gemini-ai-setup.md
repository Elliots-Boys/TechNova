# TechNova Gemini AI setup

## Purpose

The Gemini assistant is a separate experimental page at `/pages/gemini-ai.html`. The existing `/pages/ai-assistant.html` and its original wordbank, document tools, writing studio and quiz generator remain the backup and are not replaced.

## Architecture

- Browser page: `pages/gemini-ai.html`
- Browser chat controller: `js/gemini-ai.js`
- Server-side Cloudflare Pages Function: `functions/api/gemini.js`
- Cloudflare secret: `GEMINI_API_KEY`
- Gemini model: `gemini-2.5-flash-lite`

The browser sends chat history to the same-origin `/api/gemini` endpoint. The Pages Function calls Google's Gemini Developer API using the secret in the `x-goog-api-key` request header. The key is not included in browser JavaScript or repository files.

## Cloudflare configuration

In Workers & Pages > technova > Settings > Variables and Secrets:

- Production: create an encrypted Secret named `GEMINI_API_KEY`.
- Preview: create the same encrypted Secret for preview deployments before testing the pull-request preview.

The secret value cannot be read back from the dashboard or API. If the Production secret was added after the last deployment, it is not available to that already-running deployment until a later deployment.

## Free-tier operation

The implementation uses `gemini-2.5-flash-lite`, which Google's published pricing page lists with free input/output access on the Free Tier at the time this document was prepared. Free-tier availability and rate limits can change. Do not enable paid Gemini billing for this project if it must remain free. The UI reports quota exhaustion and does not automatically switch to a paid model. The endpoint does not use Google Search grounding or other paid add-ons.

Google's Free Tier may use submitted content to improve its products. Users are warned not to send secrets or sensitive information. This is a public endpoint; request-size and history limits are included, but these are not a substitute for robust per-user authentication or edge rate limiting. Review abuse protection before making the page widely available.

## Chat behaviour and privacy

- The last 12 messages are sent as context on each request.
- The last 12 messages are stored in the visitor's own browser localStorage.
- No TechNova database or Supabase schema is used or changed.
- Clear this chat removes the local conversation from that browser.
- Gemini responses may be inaccurate and should be checked.

## Testing checklist

- [ ] Confirm the Pages Function is deployed in a preview environment with the Preview secret configured.
- [ ] Send a basic question and receive a Gemini response.
- [ ] Confirm a follow-up question uses prior chat context.
- [ ] Confirm the API key is absent from browser source, network response bodies and Git history.
- [ ] Confirm empty, malformed, oversized and cross-origin requests are rejected.
- [ ] Confirm quota errors show a useful message and the original assistant remains accessible.
- [ ] Test desktop, mobile, keyboard navigation and screen-reader status announcements.
- [ ] Confirm the existing original assistant and its document/writing/quiz features still work.

No production deployment, merge, Supabase change or Cloudflare setting change is included in this pull request.
