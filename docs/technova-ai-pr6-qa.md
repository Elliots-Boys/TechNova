# TechNova AI PR66 – Smarter memory and conversation recall QA

## Scope
- Relevant context retrieval from the user's other saved conversations (using only conversations already loaded for the authenticated account).
- Explicit, user-approved memory suggestions from the current conversation.
- Edit and remove controls for saved memories.
- Non-destructive cloud sync: a stale browser snapshot must never delete cloud-only chats, projects or memories merely because they are absent locally.
- Explicit delete actions continue to issue account-scoped deletes for the selected chat, project or memories.

## Preview checklist
1. Sign in with a test account and confirm existing chats, projects and memories load.
2. Start a new chat and refer to a distinct topic from an older chat; confirm the assistant receives only a small, relevant excerpt from the older conversation.
3. Ask an unrelated question; confirm unrelated history is not added to the request.
4. In a conversation containing a clearly stated non-sensitive preference or project fact, select **Suggest memories from this chat**.
5. Review each suggestion. Accept one and reject another; verify only the accepted suggestion appears in the memory list and survives refresh / another browser.
6. Edit a saved memory, refresh, and confirm the edited value remains. Remove one memory and confirm it disappears from another browser after sync.
7. Open two browsers on the same account. Add a chat on Browser A, then make a change on Browser B without refreshing first. Confirm Browser B's sync does not delete Browser A's cloud-only chat.
8. Delete a chat and project explicitly; verify the action is reflected in cloud storage after a successful network request.
9. Test a second account and confirm no conversations or memories from the first account appear.
10. Regression-test streaming, Stop, Web Search, image understanding, document upload/export, project switching, dataset analysis, and the 10-minute client timeout.

## Privacy and limitations
- Memory suggestions are opt-in and require a user confirmation for each item. They use the existing Workers AI endpoint and may consume the account's existing AI allocation.
- Retrieval searches only the maximum 30 conversations already loaded for the signed-in account, each capped by the existing 20-message history limit. It is not an unlimited archive search.
- Retrieved conversation excerpts are passed as historical context, not instructions.
- No Supabase migration, schema, policy, billing, model, API key or production setting changes are included.
- Cloud sync no longer deletes remote-only rows by comparing them with a possibly stale local snapshot. Explicit deletes are sent directly when possible; if the browser is offline, a delete may not reach the cloud until retried manually. Preview QA must verify deletion behavior.
