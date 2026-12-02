# TechNova AI PR4 — Projects, data analysis and exports QA

## Project workspace
- [ ] Create, rename and delete a project.
- [ ] Confirm deleting a project moves its conversations to General.
- [ ] Create chats in two projects and confirm switching projects filters history.
- [ ] Refresh and confirm project names, selected project and conversations persist.
- [ ] Confirm legacy conversations appear under General.
- [ ] Confirm new chat and existing search/pin/rename/delete behaviour still works.

## Data analysis
- [ ] Upload a small CSV with headers and numeric columns.
- [ ] Confirm row/column/numeric-column counts appear.
- [ ] Switch chart metric and confirm chart updates.
- [ ] Upload a JSON array of objects and confirm charting works.
- [ ] Upload malformed, empty, oversized and non-numeric datasets; confirm helpful errors.
- [ ] Ask AI to analyse the dataset; confirm the data is included as untrusted context.
- [ ] Export SVG and open it in a browser.

## Project exports
- [ ] Export a project as TXT and inspect the content.
- [ ] Export a project as DOCX and open it in Word or compatible software.
- [ ] Export PDF / Print and choose Save as PDF.
- [ ] Confirm exports include only the selected project's conversations.

## Regression / safety
- [ ] Normal chat messages send and stream successfully.
- [ ] PR1 conversation management and document handling still work.
- [ ] PR2 web search and image understanding still work.
- [ ] Search remains opt-in; no new AI Gateway calls are made by the data preview alone.
- [ ] Check mobile layout, keyboard access, screen-reader labels and popup handling.
- [ ] Confirm no Supabase changes or production deployment.


## Preview-only AI diagnostics
- [ ] On a Cloudflare Pages Preview deployment, confirm the **Test AI (non-streaming)** button appears.
- [ ] Run the test and record whether it succeeds, the response time and returned short test response.
- [ ] If non-streaming succeeds but normal chat streaming still stalls, investigate the streaming transport/model stream separately.
- [ ] Confirm the diagnostic button is hidden on the Production hostname and the API rejects the diagnostic mode there.
- [ ] Confirm the diagnostic does not add a conversation message, enable Web Search, or change account settings.


## AI request timeout
- [ ] Confirm normal chat can continue waiting for up to 10 minutes before the browser automatically aborts the request.
- [ ] Confirm the Preview-only non-streaming diagnostic also waits up to 10 minutes.
- [ ] Confirm Web Search and image-understanding requests use the same 10-minute browser timeout.
- [ ] Confirm the Stop button still cancels an active request immediately.
- [ ] Remember: this is the browser-side timeout; it cannot override any earlier timeout imposed by Cloudflare or the upstream AI service.


## Account-linked AI memory
- [ ] Open TechNova AI while signed out: chat still works; the memory panel asks the visitor to sign in and does not save account memories.
- [ ] Sign in with an existing TechNova account: the panel shows the profile display name (falling back to signup metadata) and account creation date.
- [ ] Save a harmless preference in the memory panel; confirm it appears in the list and is included in a normal AI chat request.
- [ ] Confirm the same saved memory is included in Web Search and image-understanding requests.
- [ ] Remove one memory and clear all memories; confirm removed details are no longer included in later requests.
- [ ] Sign out and sign into a different account on the same browser; confirm memories are isolated by Supabase user ID.
- [ ] Confirm no Supabase schema, profile write, authentication flow, password, email address, or conversation auto-memory changes were introduced.
- [ ] Confirm chat still works if the Supabase CDN, auth lookup or profiles lookup is unavailable.
- Privacy: account name and signup date are read-only context; user-added memories are explicit, editable, browser-local and not stored in Supabase. Avoid saving sensitive information.


### Messaging hotfix regression
- [ ] Open the latest PR64 preview in a fresh tab and confirm the chat UI initializes without a JavaScript syntax error.
- [ ] Send a normal text message and confirm an assistant response is received.
- [ ] Confirm Stop, project switching, account memory panel, and existing chat history still initialize.
