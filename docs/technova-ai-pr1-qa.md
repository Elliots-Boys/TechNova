# TechNova AI — PR 1 QA checklist

## Scope
This PR improves the existing separate TechNova AI chat experience. It includes formatted answers, code highlighting, message actions, conversation search, rename and pin controls. It does not add web search, image understanding, voice, persistent cross-device memory, projects or data analysis.

## Static checks
- [ ] JavaScript syntax check for `js/technova-ai.js`.
- [ ] Markdown output is sanitised with DOMPurify before insertion into the page.
- [ ] If formatting libraries fail to load, responses fall back to safe plain text.
- [ ] Code highlighting and code-copy controls work for fenced code blocks.
- [ ] User messages remain text-rendered and are never interpreted as HTML.
- [ ] No API keys or provider credentials are added.

## Preview browser checks
- [ ] Create a new conversation and send a prompt.
- [ ] Confirm headings, lists, links, tables, blockquotes and inline code render correctly.
- [ ] Confirm fenced code blocks are syntax highlighted.
- [ ] Copy a full assistant response and copy an individual code block.
- [ ] Edit a previous user message; confirm later messages are removed and the revised prompt is sent.
- [ ] Regenerate the latest assistant response.
- [ ] Stop a response while it is streaming; confirm controls are restored and any received partial answer remains visible.
- [ ] Search conversation titles and message contents.
- [ ] Rename a conversation and confirm the name survives refresh.
- [ ] Pin and unpin conversations; confirm pinned chats appear in their own section.
- [ ] Delete one conversation and clear all conversations.
- [ ] Refresh the page and confirm existing browser-local chats remain available.
- [ ] Switch between conversations while idle and confirm the correct messages display.
- [ ] Upload and ask questions about the existing supported document formats to confirm prior functionality remains intact.
- [ ] Download an assistant answer as DOCX and open it in Word or LibreOffice.
- [ ] Check mobile layout, keyboard navigation and screen-reader labels.
- [ ] Confirm the original `pages/ai-assistant.html` and its tools remain unchanged.

## Known limitations
- Conversations remain in browser localStorage; they are not synced between devices.
- Search is local to the browser's saved conversation titles and message text.
- Rename uses the browser prompt dialog.
- Markdown and syntax highlighting use version-pinned jsDelivr libraries. If the CDN is unavailable, messages fall back to plain text.
- DOCX export remains a plain-text answer export and does not preserve source-document formatting, images, tables or tracked changes.
- Editing a previous user message replays that prompt without reattaching files from the original request; attachments are session-only.
- No production deployment, merge, Supabase schema change or Supabase configuration change is included in this PR.

## Release gate
Manual Preview browser testing is still required. Do not merge this PR or deploy it to Production until the user has reviewed and explicitly approved it.
