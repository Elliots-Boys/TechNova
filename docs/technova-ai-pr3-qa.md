# TechNova AI PR3 — Voice, memory and custom instructions QA

## Voice input
- [ ] Open the TechNova AI Preview in a browser that supports the Web Speech API.
- [ ] Grant microphone permission only if comfortable doing so.
- [ ] Dictate a short prompt; confirm transcription appears in the compose box.
- [ ] Review/edit the transcription before sending.
- [ ] Confirm unsupported browsers show a clear disabled state.
- [ ] Confirm microphone denial/error does not break text chat.

## Spoken replies
- [ ] Enable “Read replies aloud” and send a short prompt.
- [ ] Confirm the response is spoken once after it completes.
- [ ] Disable the toggle and confirm speech stops / later replies remain silent.
- [ ] Confirm ordinary text responses still work.

## Custom instructions and memory
- [ ] Save custom instructions and a short memory note.
- [ ] Refresh the page; confirm both fields remain on this browser.
- [ ] Start a new conversation and check the model follows relevant preferences.
- [ ] Clear saved details and refresh; confirm both fields are empty.
- [ ] Inspect the request in browser devtools: personalisation is sent only with AI requests.
- [ ] Confirm no new Supabase/database writes occur.

## Regression and accessibility
- [ ] Existing chat, streaming, stop, regenerate, edit, copy and history work.
- [ ] Existing document attachment/extraction still works.
- [ ] PR2 Web Search and image understanding still work.
- [ ] Keyboard navigation reaches all new controls; labels and focus are visible.
- [ ] Layout works at desktop and mobile widths.
- [ ] Test current Chrome/Edge and one unsupported browser if available.

## Privacy
- [ ] Confirm saved values exist only in localStorage under `technova-ai-personalisation-v1`.
- [ ] Confirm values are not written to chat history automatically.
- [ ] Confirm Clear removes the local key and values.
- [ ] Explain that saved text is sent with each AI request and voice recognition may use browser services.
