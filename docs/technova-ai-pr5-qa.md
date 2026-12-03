# TechNova AI PR65 — Cloud conversations and persistent memory QA

## Supabase and account isolation
- [ ] Confirm the three PR65 tables exist: `technova_ai_conversations`, `technova_ai_projects`, and `technova_ai_memories`.
- [ ] Confirm RLS is enabled on all three tables.
- [ ] Sign in as Account A and create a conversation, project and saved memory.
- [ ] Sign in as Account B and confirm none of Account A's conversations, projects or memories are visible.
- [ ] Confirm direct reads/writes are restricted to the authenticated user's own rows.
- [ ] Confirm signed-out visitors cannot read or write cloud rows.

## Cross-device chat synchronisation
- [ ] On Device A, sign in and create a new conversation with several user and assistant messages.
- [ ] On Device B, sign into the same TechNova account and open TechNova AI.
- [ ] Confirm the conversation, title, messages, pinned state and project assignment load.
- [ ] Add a message on Device B, refresh Device A and confirm the new message appears.
- [ ] Delete a conversation on one device and confirm the deletion synchronises.
- [ ] Confirm image bytes are not uploaded or stored; image attachments must be reattached after refresh.

## Projects
- [ ] Create, rename and delete a project; confirm the changes synchronise to another device.
- [ ] Confirm deleting a project moves its conversations to General.
- [ ] Confirm selecting a project filters the cloud-synchronised conversation list.
- [ ] Confirm TXT, DOCX and PDF/Print exports still work for the selected project.

## Persistent AI memories
- [ ] Save a harmless memory on Device A.
- [ ] Confirm it appears on Device B after signing into the same account.
- [ ] Start a new chat on Device B and ask a question that directly relates to the saved memory.
- [ ] Remove one memory and confirm it disappears on Device A after refresh.
- [ ] Clear all memories and confirm they are removed from the cloud account.
- [ ] Confirm normal chat and Web Search include saved memories when relevant.

## Existing browser-only data and account switching
- [ ] With an account that has no cloud data, open a browser containing older local conversations and confirm the import option appears.
- [ ] Use the explicit import action and confirm local conversations, projects and memories are copied to cloud.
- [ ] Confirm import merges by conversation ID and does not silently overwrite cloud records.
- [ ] Confirm the local backup remains available if import or network sync fails.
- [ ] Sign out; confirm the previous account's cloud chats are cleared from the page view and browser's active chat key.
- [ ] Sign into a different account on the same browser; confirm no previous account data is automatically imported.

## Regression
- [ ] Normal streaming chat, Stop, Regenerate, Edit and message copying still work.
- [ ] Web Search and image understanding still work.
- [ ] Document uploads, dataset analysis, charting and exports still work.
- [ ] Confirm browser-local signed-out chat still works.
- [ ] Confirm cloud sync failure leaves local changes available and displays a clear status.
- [ ] Check mobile layout, keyboard access and screen-reader labels.

## Known limitations
- Only the latest 30 conversations, 30 projects and 30 saved memories are retained by the existing application limits.
- Images are not persisted; users must reattach them after refresh.
- Legacy browser-only data is not automatically assigned to an account. Import it explicitly from the browser that contains it.
- Cloud sync requires an active TechNova login and network connectivity.
