# TechNova Cloudflare AI — QA checklist

## Static checks
- [ ] JavaScript syntax check for `js/technova-ai.js` and `functions/api/technova-ai.js`.
- [ ] Confirm the API route uses the Workers AI binding only on the server.
- [ ] Confirm no provider API key or other secret is present in frontend code.
- [ ] Confirm request validation and safe text rendering.
- [ ] Confirm GLM reasoning is disabled and output tokens are capped.

## Preview browser checks
- [ ] Preview deployment completes and is accessible.
- [ ] Preview environment has a Workers AI binding named `AI`.
- [ ] First message returns a model response.
- [ ] A slow/stalled request times out after 60 seconds and restores the send controls.
- [ ] Follow-up message uses recent conversation context.
- [ ] Browser-local history survives refresh.
- [ ] New chat and clear-history controls work.
- [ ] Prompt suggestion buttons prefill the input.
- [ ] Mobile layout and keyboard navigation work.
- [ ] Original TechNova AI page and its tools remain unchanged and usable.

## Not yet verified
- [ ] Real Cloudflare Workers AI response from the Preview environment (must be completed against the new deployment).
- [ ] Signed-in and signed-out browser regression checks.
- [ ] Screen-reader testing.
- [ ] Rate-limiting/abuse controls for public launch.

No production deployment is part of this PR.
