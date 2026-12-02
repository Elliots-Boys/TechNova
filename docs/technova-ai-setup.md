# TechNova AI — Cloudflare Workers AI setup

This guide configures the separate generative assistant at `/pages/technova-ai.html`. The original `/pages/ai-assistant.html` and its existing browser-based tools are preserved.

## Cloudflare binding

The Pages Function expects a Workers AI binding named `AI`. It does not need a Gemini/Groq/OpenAI API key.

1. Open the Cloudflare dashboard.
2. Go to **Workers & Pages** and select the **technova** Pages project.
3. Open **Settings → Functions → Bindings** (the exact dashboard grouping may vary).
4. Under the **Preview** environment, choose **Add binding → Workers AI**.
5. Set the variable name to exactly `AI` and save.
6. Trigger a new Preview deployment for this branch so the binding is available to the Function.
7. Open the Preview URL and test `/pages/technova-ai.html`.

For now, configure **Preview only**. Do not add a Production binding or merge this PR unless you decide to do that later. Pages environments are configured separately; the binding must be added separately to Production when the feature is approved for release.

Official instructions: https://developers.cloudflare.com/pages/functions/bindings/

## Model and free allowance

The Function currently uses `@cf/zai-org/glm-4.7-flash`. Reasoning is explicitly disabled for normal chat replies to avoid spending time generating hidden reasoning before the answer. The request caps output at 1,200 tokens. Workers AI currently includes 10,000 Neurons per day at no charge on the Free plan. The daily allowance resets at 00:00 UTC. If the allowance is exceeded, requests can fail until the allowance resets. Cloudflare may change model availability and pricing, so check the current model catalogue and pricing before enabling the feature for wider use.

Pricing: https://developers.cloudflare.com/workers-ai/platform/pricing/

## Privacy and limits

- Browser chat history is stored in the visitor's local storage and can be cleared using the page controls.
- Messages are sent to Cloudflare Workers AI through the same-origin Pages Function.
- No provider API key is stored in the browser or repository.
- The Function validates request origin, JSON content, message roles, message lengths and total request size.
- This version does not include durable per-user rate limiting. Before public promotion, consider Cloudflare rate-limiting rules and abuse monitoring.
- Do not enter passwords, private keys, financial details or other sensitive information into the assistant.
- AI responses may be inaccurate and should be checked.

## Testing

1. Confirm the Preview deployment has completed.
2. Confirm the `AI` binding exists in the Preview environment.
3. Open `/pages/technova-ai.html` on the Preview URL.
4. Send a simple question, then a follow-up to test conversation context.
5. Refresh the page and confirm browser-local history returns.
6. Use **Clear saved history** and confirm the chat is cleared.
7. Try an oversized/invalid request only in a controlled test; the Function should return a validation error.
8. Confirm the original `/pages/ai-assistant.html` still works independently.
9. Confirm a request that takes longer than 60 seconds displays a timeout message and re-enables the chat controls.

No Supabase changes are required. Do not merge or deploy to Production until you have reviewed and approved the PR.
