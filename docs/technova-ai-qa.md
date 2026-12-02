# TechNova Cloudflare AI — QA checklist

## Static checks
- [ ] JavaScript syntax check for `js/technova-ai.js` and `functions/api/technova-ai.js`.
- [ ] Endpoint uses server-side Workers AI binding only; no API key in frontend.
- [ ] Same-origin validation, request-size limits and safe text rendering.
- [ ] Stream handling and two-minute browser abort behaviour.

## Preview browser checks
- [ ] Preview deployment completes and AI binding is present.
- [ ] Streamed answer appears progressively.
- [ ] Follow-up message includes recent conversation context.
- [ ] Create multiple chats, switch, delete one, refresh and clear all.
- [ ] Chat history remains browser-local.
- [ ] Upload supported PDF, DOCX, TXT, MD, CSV and JSON; test three-file and 8 MB limits.
- [ ] Ask questions about a document and request a full rewrite.
- [ ] Download generated DOCX and open in Word/LibreOffice.
- [ ] Confirm scanned PDFs and unsupported formats produce clear errors.
- [ ] Attachments clear when switching conversations and are not persisted.
- [ ] Mobile layout, keyboard navigation and screen-reader labels.
- [ ] Original TechNova AI remains independently usable.

## Limitations / outstanding manual QA
- [ ] Scanned PDF OCR is not included.
- [ ] DOCX export creates a clean text document; it does not preserve original formatting, tables, images or tracked changes.
- [ ] Streaming behaviour must be verified against the actual Cloudflare Pages Preview runtime/model.
- [ ] Signed-in/signed-out browser regression and abuse/rate-limit checks.
- [ ] No Production deployment, merge or Supabase changes are included.
