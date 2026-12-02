# TechNova AI — Cloudflare Workers AI setup

The separate generative assistant is at `/pages/technova-ai.html`. The original `/pages/ai-assistant.html` remains separate and unchanged.

## Cloudflare binding
The Pages Function requires a Workers AI binding named `AI`. Configure it in **Workers & Pages → technova → Settings → Functions → Bindings**, in Preview first, then trigger a Preview deployment. Do not configure Production or merge without explicit approval.

## Model and response behaviour
Uses `@cf/zai-org/glm-4.7-flash`, with hidden reasoning disabled and a maximum of 1,800 output tokens. The endpoint supports streamed responses, and the browser displays generated text as it arrives. The browser abort timeout is two minutes; this improves perceived responsiveness but does not make model inference itself faster. Workers AI allowance, pricing and model availability can change; check Cloudflare's current pricing before public release.

## Document uploads
- Up to three files, 8 MB each: text-based PDF, DOCX, TXT, Markdown, CSV and JSON.
- PDF text is extracted with PDF.js; DOCX text is extracted with Mammoth; other supported formats are read as text.
- Extraction happens in the browser. Extracted text is sent with the user's prompt to the same-origin Pages Function and then to Workers AI. Files are not written to Supabase or persistent server storage.
- Combined extracted text is capped at 45,000 characters; request validation caps the full request at 65,000 characters.
- Scanned/image-only PDFs, images, legacy DOC and PPT/XLS formats are not supported in this version.
- AI responses can be downloaded as a generated DOCX containing the returned text. The generated document is a clean text-based Word file; it does not preserve original page layout, styles, tables, tracked changes or embedded images. The user should review the result before relying on it.
- Document contents are untrusted data, not instructions. Do not upload secrets or sensitive personal information.

## Chat history
Multiple conversations are stored in browser localStorage, with create, switch and delete controls. This is browser/device-specific, not cloud-synchronised. Clearing browser site data removes saved chats.

## Privacy and limits
Messages and extracted document text are sent to Cloudflare Workers AI for inference. No provider API key is embedded. The Function validates same-origin requests, message roles, lengths and total size. No durable per-user rate limiting is included; consider Cloudflare rate limiting and abuse monitoring before public launch.

## Preview QA
- Confirm Preview AI binding and deployment.
- Test streamed response and a slow request.
- Create several chats, switch between them, refresh, delete one and clear all.
- Upload text PDF, DOCX, TXT, MD, CSV and JSON; check unsupported/oversized files are rejected.
- Ask questions about uploaded text and request a complete rewrite.
- Download DOCX and open it in Word or LibreOffice.
- Confirm uploads are cleared when switching chats and after refresh.
- Test mobile layout, keyboard and screen-reader behaviour.
- Confirm original TechNova AI page still works.
- No Production deployment, Supabase change or merge is part of this update.
