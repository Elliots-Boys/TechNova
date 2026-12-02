# TechNova Gemini AI setup

## Purpose

The Gemini assistant is a separate page at `/pages/gemini-ai.html`. The existing `/pages/ai-assistant.html` and its original tools remain available as the backup and are not replaced.

## Architecture

- Browser page: `pages/gemini-ai.html`
- Browser chat controller: `js/gemini-ai.js`
- Server-side Cloudflare Pages Function: `functions/api/gemini.js`
- Cloudflare encrypted secret: `GEMINI_API_KEY`
- Default Gemini model: `gemini-3.8-flash`
- Alternative model: `gemini-3.5-flash-lite` (change the MODEL constant in the function)

TechNova is hosted on Cloudflare Pages and connected to GitHub. The browser sends chat history to the same-origin `/api/gemini` endpoint. The Pages Function calls Google's Gemini Developer API using the secret in the `x-goog-api-key` request header. The key is never included in browser JavaScript or repository files. Because the endpoint is same-origin, a separate CORS allowlist and a manually pasted endpoint URL are not required.

## What the owner needs to do

1. Open Cloudflare Dashboard and select **Workers & Pages** → **technova** → **Settings** → **Variables and Secrets**.
2. Under the **Preview** environment, add an encrypted secret named exactly `GEMINI_API_KEY` and paste the current Gemini API key as its value. Do not put the key in GitHub, source files, chat, or a normal text variable.
3. Save the secret. A new preview deployment is needed for the function to receive the updated binding; push a small commit to this feature branch or use the redeploy action for the latest preview if Cloudflare offers it.
4. Open the PR preview and visit `/pages/gemini-ai.html`. Send a simple prompt, then ask a follow-up that depends on the first answer.
5. Tell the developer whether both messages work or copy the browser error/status text (never share the API key).

The Production environment already showed an encrypted `GEMINI_API_KEY` binding during the last read-only configuration check. Its value cannot be read back, so its validity has not been confirmed. Do not merge the pull request until the preview test succeeds and the owner is ready for the new page to become public. When the PR is merged, Cloudflare Pages will build the production version and the Production secret will be used.

## Model and free-tier notes

The default model is `gemini-3.8-flash`. Google's Gemini API pricing page currently lists free input and output token access for its Standard tier. Free access has usage limits and availability can change. Do not enable paid billing if the project must remain free. Google's Free Tier may use submitted content to improve its products; the page warns visitors not to send secrets or sensitive information. The alternative `gemini-3.5-flash-lite` is available by changing the MODEL constant in `functions/api/gemini.js`.

Official references:
- [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [Gemini API models](https://ai.google.dev/gemini-api/docs/models)

## Chat behaviour and security

- The last 12 messages are sent as conversation context.
- The last 12 messages are stored in the visitor's browser localStorage.
- No TechNova database or Supabase schema is used or changed.
- Markdown, inline code and fenced code blocks are rendered without trusting raw HTML from model responses.
- Requests are same-origin only, with message-count, per-message and total-text limits.
- This is a public endpoint and does not include durable per-user rate limiting. Consider Cloudflare rate limiting before broad public promotion.
- Google Gemini responses may be inaccurate and should be checked.

## Testing checklist

- [ ] Add the Preview `GEMINI_API_KEY` secret and redeploy preview.
- [ ] Send a basic prompt and receive a Gemini response.
- [ ] Confirm a follow-up question uses earlier chat context.
- [ ] Confirm Markdown, links and code blocks display correctly.
- [ ] Confirm the API key is absent from browser source, network response bodies and Git history.
- [ ] Confirm malformed, oversized and cross-origin requests are rejected.
- [ ] Confirm quota errors show a useful message.
- [ ] Confirm the original assistant and its existing tools still work.
- [ ] Test desktop, mobile and keyboard navigation.

No production merge, production deployment, Supabase change or Cloudflare setting change is included in this pull request.
