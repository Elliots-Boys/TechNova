# TechNova AI PR 2 — Search and image understanding setup

## What this PR adds

- Optional live web search from the TechNova AI chat page.
- AI answers grounded in up to five live search results, with numbered citations and clickable source cards.
- Image uploads for questions about screenshots, diagrams, photos and other supported images.
- Image understanding uses Cloudflare Workers AI model `@cf/moondream/moondream3.1-9B-A2B`.
- Search and image requests are made only after the visitor explicitly chooses the relevant feature.

## Web search setup and billing

Web search uses the Cloudflare Workers AI binding's `AI.websearch()` method and Cloudflare Web Search API through the account's default AI Gateway.

Cloudflare's current documentation states that web search requires AI Gateway credits or a search-provider API key stored on the gateway. Provider searches are usage-billed; this feature is not guaranteed to be free. The UI therefore leaves web search off by default and displays a billing warning beside the opt-in checkbox.

Before using Web Search in Preview:
1. Review the Cloudflare AI Gateway and Web Search pricing for the account.
2. Check whether the default AI Gateway has credits or a provider key configured.
3. Only add credits or configure a provider if the account owner explicitly chooses to do so.
4. Do not place provider keys, Cloudflare tokens or other secrets in this repository or frontend.
5. If billing is not configured, the endpoint returns a clear setup message and normal chat remains available.

The backend currently requests the `ceramic` provider with up to five results. It sends search snippets as untrusted source material to the existing GLM chat model, which is instructed not to follow webpage instructions and to cite only the supplied numbered sources.

The Cloudflare Workers AI `websearch()` binding requires a runtime that supports it. Cloudflare documents support in workerd 1.20260924.1 / Wrangler 4.141.0 and later. The Pages project currently has an AI binding in Preview and compatibility date `2026-09-24`; verify runtime support by testing the Preview endpoint.

## Image understanding

- Model: `@cf/moondream/moondream3.1-9B-A2B`.
- Supported browser uploads: JPEG, PNG and WebP.
- Maximum image size: 4 MB.
- Maximum question size: 2,000 characters.
- Images are converted to a data URI in the browser and sent to the same-origin Pages Function.
- The Pages Function validates the data URI and passes the image to Workers AI.
- The image is not uploaded to Supabase or stored by TechNova. A temporary in-memory preview is shown in the current browser session; image bytes are deliberately omitted from localStorage.
- After refreshing, the conversation keeps the image filename/placeholder but not the image itself. Reattach the image to regenerate an image answer.
- Images and extracted document attachments are sent separately; attach them in separate messages for now.

Cloudflare documents Moondream 3.1 as a vision model supporting image query, caption, point and detect tasks. This implementation uses its query task for question-answering.

## Privacy and security

- Requests use same-origin POST endpoints and reject cross-origin requests.
- File contents are not stored on the server by these endpoints.
- Image payloads are size-limited and restricted to JPEG, PNG or WebP data URIs.
- Search URLs are validated and only HTTP(S) sources are rendered as clickable links.
- Search snippets are treated as untrusted data in the model prompt.
- Search is optional and is not activated automatically.
- Never upload private documents, credentials, account recovery information or other sensitive content.

## Troubleshooting

- **Web search says credits/provider key are required:** normal chat is still available. Check AI Gateway billing and provider setup; do not add credits without the account owner's decision.
- **Web search is unsupported in this runtime:** check Cloudflare Pages compatibility/runtime support for `AI.websearch()`.
- **Image understanding unavailable:** check the Preview AI binding, Workers AI model availability and current account usage allowance.
- **Unsupported image:** use a JPEG, PNG or WebP file smaller than 4 MB.
