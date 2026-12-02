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
