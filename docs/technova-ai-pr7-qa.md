# TechNova AI PR67 – Personalisation QA

## Scope
- Account-scoped custom instructions (maximum 1,000 characters).
- Response tone, response detail, formatting and assistant style preferences.
- Preferences are applied to normal chat, Web Search and image-understanding requests.
- Preferences are stored in browser local storage under the signed-in user's ID. They are not cloud-synced or shared across devices.

## Preview checklist
1. Sign in and open **Personalise TechNova AI** in the sidebar.
2. Change each preference, add a short custom instruction, and select **Save preferences**.
3. Send a normal chat prompt and confirm the chosen style is reflected without overriding the actual request.
4. Enable Web Search and confirm the same preferences are applied to the answer.
5. Attach an image and confirm the preferences are included in the image-understanding request.
6. Refresh the page and confirm the preferences remain selected.
7. Sign out and confirm the controls are disabled and no account preferences are displayed.
8. Sign in as a second test account in the same browser and confirm the first account's preferences do not appear.
9. Return to the first account and confirm its settings remain available locally.
10. Select **Reset** and confirm defaults are restored and remain after refresh.
11. Test a custom instruction up to 1,000 characters and confirm longer input is capped.
12. Regression-test saved memories, conversation recall, cloud chat sync, projects, attachments, streaming, Stop, document export and existing AI tools.

## Privacy and limitations
- Preferences are local to the current browser and keyed by Supabase Auth user ID.
- They are not written to Supabase and do not sync to other devices.
- Custom instructions are sent with AI requests when the user is signed in. Do not enter passwords or sensitive information.
- User preferences are context only and cannot override system instructions, safety requirements or the current request.
- No database migration, schema, RLS, credentials, billing, model binding or Production setting changes are included.
