# TechNova AI — PR 2 QA checklist

## Scope
This PR adds optional Cloudflare Web Search with citations and image understanding. It preserves PR 1 chat formatting, message actions, conversation management and existing document extraction/export.

## Static checks
- [ ] JavaScript syntax check for `js/technova-ai.js`.
- [ ] Syntax checks for `functions/api/technova-search.js` and `functions/api/technova-vision.js`.
- [ ] Search endpoint validates same-origin, JSON content, query length, message roles/count/size and source URLs.
- [ ] Search snippets are treated as untrusted input.
- [ ] Only HTTP(S) search result URLs are returned and rendered.
- [ ] Vision endpoint validates same-origin, question length, data URI MIME type and request size.
- [ ] Image bytes are excluded from localStorage.
- [ ] No API keys, provider credentials or Cloudflare tokens are added.

## Preview browser checks
- [ ] Open TechNova AI in the PR 2 Preview.
- [ ] Confirm normal chat still streams and Markdown/code formatting still works.
- [ ] Confirm existing edit, regenerate, stop, copy, rename, pin, search-history and delete controls still work.
- [ ] Confirm existing PDF/DOCX/TXT/MD/CSV/JSON document extraction and DOCX answer export still work.
- [ ] Confirm Web Search is off by default.
- [ ] Enable Web Search only after checking the account's AI Gateway billing setup.
- [ ] Ask a current factual question and confirm the answer has numbered citations.
- [ ] Confirm the source cards open the corresponding result URLs in a new tab.
- [ ] Try a query that returns no useful results and confirm a clear response.
- [ ] Test missing AI Gateway credits/provider configuration and confirm normal chat still works.
- [ ] Attach a JPEG, PNG and WebP image under 4 MB; ask what it shows.
- [ ] Confirm the image is displayed in the current chat and the model answers a question about it.
- [ ] Test an unsupported file type and an image larger than 4 MB.
- [ ] Confirm image bytes are not present in localStorage after sending.
- [ ] Refresh the page and confirm text conversation history remains; confirm image bytes are not restored.
- [ ] Confirm regenerate of an image answer asks the user to reattach the image after refresh.
- [ ] Confirm image and document attachments cannot accidentally be sent together.
- [ ] Test stop/abort behaviour for search and image requests.
- [ ] Test responsive layout, keyboard operation and screen-reader labels.

## Known limitations
- Web Search is a Cloudflare Web Search API feature routed through AI Gateway. It may incur provider charges and requires AI Gateway credits or a provider key. The feature is opt-in and off by default.
- Search uses up to five results and a non-streaming grounded answer; citations are displayed as source cards.
- Search availability depends on the deployed Workers runtime supporting `env.AI.websearch()`.
- Image analysis uses the separate Moondream 3.1 model, not the existing GLM chat model.
- Image uploads are limited to JPEG, PNG and WebP, maximum 4 MB.
- Image data is held in memory for the active page session only and is not restored after refresh.
- Image and document attachments must be sent in separate messages.
- Search and image analysis require manual Preview testing against the account's live Workers AI and AI Gateway configuration.
- No Supabase schema/settings/storage/policy changes are included.
- No Production deployment or merge is included.

## Release gate
Manual Preview testing is required. Do not merge this PR or deploy to Production until the user has reviewed and explicitly approved it.
