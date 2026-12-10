# TechNova — Master Project Document

> **Purpose:** This is the central project memory for TechNova. Update it whenever a significant architectural decision, feature, deployment, bug, pull request, or roadmap decision changes.
>
> **Last consolidated:** 7 December 2026  
> **Repository:** [Elliots-Boys/TechNova](https://github.com/Elliots-Boys/TechNova)  
> **Live website:** [https://technova-bmm.pages.dev](https://technova-bmm.pages.dev/)

---

## 1. Project overview

**TechNova** is a technology-focused website and community platform. Its branding currently uses the tagline **“Technology for what's next.”**

The project's direction is to bring technology information, news, events, learning resources, community features, account functionality, developer-facing services, and browser-based productivity tools together.

TechNova has grown beyond a simple informational website. The longer-term ambition is an all-in-one technology platform, while preserving the existing website and its working features.

This document distinguishes between:
- **Confirmed/current:** visible in the repository or confirmed in project decisions.
- **Historical:** recorded from earlier development conversations; may need checking against the current deployment.
- **Planned:** agreed future work, not a claim that the feature already exists.
- **Unverified:** needs a fresh repository, Supabase, Cloudflare, or browser check.

## 2. Core project details

| Item | Value |
|---|---|
| GitHub repository | `Elliots-Boys/TechNova` |
| Default branch | `main` |
| Website | `https://technova-bmm.pages.dev` |
| Hosting platform | Cloudflare Pages |
| Pages project name | `technova` |
| Supabase project reference | `maxlbgiomkdfynnjoghs` |
| Supabase project URL | `https://maxlbgiomkdfynnjoghs.supabase.co` |
| Frontend | HTML, CSS and JavaScript |
| Database/backend services | Supabase |
| Source control and reviews | GitHub branches and pull requests |

**Security note:** Never place passwords, private API keys, service-role keys, access tokens, OAuth client secrets, or other credentials in this document. Public project identifiers and URLs are not substitutes for credentials. Check the actual environment and Supabase settings before changing backend configuration.

### 2.1 Technology stack

- **HTML:** page structure and content.
- **CSS:** shared visual styling and responsive layouts.
- **JavaScript:** navigation, page interactions, assistant tools and browser-side functionality.
- **Supabase:** PostgreSQL database and authentication/backend services.
- **Cloudflare Pages:** website hosting.
- **GitHub:** source code, history, branches, pull requests and review workflow.

Historical project work also discussed a Cloudflare Worker. Its current deployment and purpose must be verified before relying on it.

## 3. Design and navigation conventions

The site uses a dark technology-oriented visual style, with navy/dark surfaces and bright cyan/blue/purple accents.

The homepage title in the repository is **“TechNova — Technology for what's next.”**

Important recorded navigation preference:
- The **Tools** navbar link should appear on `index.html` only, not automatically on every page.

Do not redesign the homepage, dashboard, shared navigation, or unrelated site areas while implementing a scoped feature unless the user explicitly requests it.

## 4. Website pages and areas

The current sitemap and repository inspection show these page areas. A page existing in the repository does not prove every proposed capability is complete or currently working.

| Area | Known page/path | Notes |
|---|---|---|
| Homepage | `index.html` | Main landing page and site navigation |
| Events | `pages/events.html` | Event listings and event-related flows |
| Technology | `pages/technology.html` | Technology content |
| Innovation | `pages/innovation.html` | Innovation-related content |
| News | `pages/news.html` | News/articles |
| About | `pages/about.html` | About TechNova |
| Contact | `pages/contact.html` | Contact page |
| Login | `pages/login.html` | Authentication entry |
| Signup | `pages/signup.html` | Account registration |
| Account | `pages/account.html` | Account area |
| Settings | `pages/settings.html` | User settings |
| Discover | `pages/discover.html` | Discovery content |
| Community | `pages/community.html` | Community area |
| Resources | `pages/resources.html` | Learning/resources |
| FAQ | `pages/faq.html` | Frequently asked questions |
| Support | `pages/support.html` | Support information |
| AI Assistant | `pages/ai-assistant.html` | Assistant and browser-based tools |
| Personal dashboard | `pages/dashboard.html` | Signed-in member workspace; refreshed in PR #36 |
| OAuth consent | `pages/oauth-consent.html` | Application authorisation/consent UI |
| Authorised apps | `pages/authorized-apps.html` | User's authorised applications UI |
| OAuth developer information | `pages/oauth-developers.html` | Developer-facing sign-in information |

Other features discussed or present during earlier development include projects, updates, experiments, status, idea submissions, notifications, dashboard, challenges, directory, calendar, bookmarks, metrics and feedback. Their exact current implementation and status should be checked in the repository before changing or documenting them as complete.

### 4.1 Community status — historical finding

On 23 November 2026, the Community page was reviewed and found to have topic categories and guidelines, but not a complete forum experience. The missing capabilities identified at that time included creating posts/topics and replying to posts. Article and event comments were separate from a full discussion forum.

**Action:** Re-check the current Community page and code before treating this historical finding as current.

## 5. Infrastructure and backend

### 5.1 Cloudflare

- The public Pages site is `https://technova-bmm.pages.dev`.
- The Cloudflare Pages project is named `technova`.
- Preview deployments may be available for branches/PRs, but never assume a preview URL exists or is healthy without checking the actual deployment or PR checks/comments.
- Production deployments must not be triggered without the user's explicit permission.

A historical conversation recorded a Cloudflare Worker deployment and issues with Pages Git integration. This is historical context only; verify current Cloudflare configuration before making changes.

### 5.2 Supabase

The known project reference is `maxlbgiomkdfynnjoghs`, with project URL:

`https://maxlbgiomkdfynnjoghs.supabase.co`

The repository contains a shared Supabase client configuration in `js/supabase-config.js`. The client is initialised when the Supabase browser library is available. The repository file has historically used a publishable/anonymous browser key; do not copy keys into documentation, commits, chat, or public issue descriptions.

Supabase is used for authentication and application data. Historical work has involved event registrations and the AI knowledge bank.

**Backend change policy:** Do not change Supabase settings, database schema/data, Row Level Security policies, authentication providers, secrets, or Edge Functions unless the user separately and explicitly approves that specific backend work.

### 5.3 Historical database notes

Earlier database work recorded:
- A duplicate index on `event_registrations` was removed.
- An index on `event_registrations.user_id` was added.
- A database health review identified a `SECURITY DEFINER` function named `register_for_event()`.
- Leaked-password protection was reported disabled at that time.

These are historical notes, not a statement of current database health. Re-run an authorised, read-only review before making any claim about present status or proposing a change.

## 6. Authentication and TechNova sign-in / OAuth

An important direction discussed for TechNova is acting as an identity provider, allowing third-party applications to offer a **Continue with TechNova** sign-in experience.

The Supabase Auth issuer URL discussed was:

`https://maxlbgiomkdfynnjoghs.supabase.co/auth/v1`

The repository contains:
- `pages/oauth-consent.html`
- `pages/authorized-apps.html`
- `pages/oauth-developers.html`

These pages establish that an OAuth/developer-facing experience exists in the codebase. They do not, by themselves, prove that every OAuth flow, callback, provider, scope, consent validation, token exchange, or production setting is configured correctly.

### 6.1 Identity provider discussions

The historical provider discussion included Roblox, Telegram, Google, Microsoft, Discord, GitHub, Twitch, Spotify and email.

The recorded decision was that Roblox already existed and Telegram was accepted as the next custom provider to investigate/add. Google, Microsoft, Discord, GitHub, Twitch, Spotify and email were discussed as possibilities.

**Important:** A provider being discussed or accepted as a future task is not proof that it is configured or live. Check Supabase Auth provider settings and the corresponding application code before describing provider availability.

Supabase plan limitations for custom providers were discussed. Verify current plan capabilities and provider requirements before implementation.

## 7. AI Assistant — current architecture and principles

### 7.1 Main files

- `pages/ai-assistant.html`
- `js/ai-assistant.js`
- `js/ai-enhancements.js`

Additional AI features are loaded as separate scripts where appropriate, for example:
- `js/ai-writing-studio.js` (introduced in PR #33)

### 7.2 What the existing assistant is

The original TechNova assistant uses a curated/local knowledge bank and deterministic browser-side functionality. It must not be described as a fully generative AI model unless a real generative provider/model is actually integrated and verified.

The assistant can provide information from its knowledge bank and has had event-related integration work. A server-side AI function was found during earlier investigation but was not connected to the assistant at that time.

### 7.3 AI knowledge bank — historical investigation

On 23 November 2026, an investigation recorded:
- 19 local knowledge-bank entries in `js/ai-assistant.js`.
- Zero entries in the Supabase `ai_wordbank` table at the time checked.
- A server-side AI function existed but was disconnected from the assistant.

PR #24 was proposed to increase the local knowledge bank from 19 to 95 entries by adding 76 entries across more technology topics. Its final merge status is not established in this master record and must be checked in GitHub.

### 7.4 AI development decisions

The user explicitly decided:
1. Keep the existing AI provider/functionality and free functionality; build tools around it.
2. Keep personal data in the browser wherever possible.
3. Build the agreed roadmap in order, one feature/PR at a time.
4. Keep the platform completely free; do not introduce paid external AI APIs.
5. Do not reintroduce the experimental local AI model.
6. Dashboard work is now an explicitly approved, separate phase after the AI roadmap: personal dashboard first, admin dashboard in a later separate PR.
7. Preserve existing features and create separate PRs for review/merge by the user.
8. Do not deploy production without permission.
9. Leave Supabase untouched unless separately approved.

**Capability wording:** Deterministic tools, templates, curated knowledge-bank answers, text substitutions, local calculations and external public-data lookups are not the same thing as generative AI. Describe each feature honestly.

### 7.5 AI features introduced in earlier work
PR #26 was recorded as merged by the user. Its features included:- Browser-local chat history.
- New chat and history selection.
- Clear history.
- Helpful/not helpful feedback.
- Browser-side document extraction.
- Local document search.
- Extractive summaries.
- Document comparison.
- Flashcard/revision prompts.
- Calculator.
- Unit conversion.
- Word count.
- Optional Wikipedia search.
- Open-Meteo weather lookup using location permission.
- Frankfurter currency lookup.

Document formats recorded as supported included PDF, DOCX, PPTX, XLSX, TXT, Markdown, CSV, JSON and HTML.

Known limitations recorded:
- Scanned PDFs require OCR; OCR was not implemented.
- PPTX and XLSX extraction is text-oriented.
- Uploaded document contents were held in memory for processing and were not sent to an AI provider.
- Public-data features depend on their external services being available.

Re-test current behaviour before claiming every item remains fully operational.

## 8. AI experiment history

The experimental local WebAssembly model was tested and produced poor/repetitive responses. The user decided to remove it completely.

Historical PRs:
- **PR #28:** local model WASM fallback.
- **PR #29:** local model output-quality adjustments.
- **PR #30:** short repetitive-output guard; closed and superseded by PR #31.
- **PR #31:** removal of the experimental local model.

The recorded PR #31 branch was `remove/technova-local-ai-model`, and its intended changes were to remove `js/ai-local-model.js`, remove obsolete QA material, remove local-model routing/UI from `js/ai-enhancements.js`, and remove its script from `pages/ai-assistant.html`.

The last known historical status was that PR #31 was open/draft and had not been merged at that point. **Its current status must be checked in GitHub.** Do not reintroduce the experimental model unless the user explicitly changes this decision.

## 9. AI roadmap

The agreed roadmap is to extend the existing assistant with useful free tools. The roadmap below is **feature order**, not a promise that a GitHub PR with the same number has already been created. GitHub assigns PR numbers automatically.

| Order | Feature | Scope |
|---:|---|---|
| 1 | Advanced assistant controls | Answer formatting, copy/download controls and saved preferences |
| 2 | AI Writing Studio | Basic proofreading, tone/wording tools, shorten/expand prompts, paraphrase and simplify |
| 3 | Quiz generator | Multiple choice, true/false, difficulty, scoring and explanations |
| 4 | Flashcards | Document-based cards, flip, mastered/practice status and shuffle |
| 5 | Study planner | Assignments, deadlines, revision schedules, tasks and progress; browser storage |
| 6 | Online code editor | HTML/CSS/JS editor, live preview, download and examples |
| 7 | Developer toolkit | Formatting, JSON validation, HTML/CSS utilities, regex tester, colour picker and code explanations/examples |
| 8 | Website builder | Template/instruction-based site creation, editable HTML/CSS/JS, preview and ZIP export |
| 9 | Document studio | Supported PDF/document utilities, merge/split where libraries permit, conversions, notes and summaries |
| 10 | Notes and productivity | Local notes, organisation, search/export, to-do lists and checklists |
| 11 | Presentation/report creator | Outlines, slide/report content, templates and supported exports |
| 12 | Research assistant | Free search services, sourced summaries, links and clear distinction between sourced facts and explanations |
| 13 | Language toolkit | Optional free translation service, language identification, simplification and vocabulary practice |
| 14 | Image studio | Browser-side resize, crop, format conversion and filters |
| 15 | Creative studio | Posters, social graphics, templates and downloads |
| 16 | Export tools | Conversation TXT/PDF/DOCX export and import/export utilities |
| 17 | Privacy and performance | Browser-storage review, error handling, speed, accessibility and privacy/security review |

### 9.1 Technical principles for roadmap work

- Use existing project architecture and browser JavaScript where practical.
- Prefer local processing and IndexedDB/local storage for user-owned content.
- Use open-source browser libraries where appropriate and compatible.
- Public/free APIs may be used only where they are genuinely free and their privacy/availability implications are made clear.
- No paid AI APIs, paid model inference, or experimental local AI model.
- Do not promise generative capabilities from deterministic templates or substitutions.
- Preserve existing assistant, uploads, chat history and quick tools.
- Dashboard work is outside the AI feature roadmap and is handled in separately approved dashboard PRs.
- No Supabase changes without separate approval.

## 10. Pull request and development history

This table records known PR history. Where a final state has not been verified, it is explicitly marked unknown.

| PR | Work | Recorded status / notes |
|---:|---|---|
| #24 | Expand local AI knowledge bank from 19 to 95 entries | Proposed; final merge status unknown |
| #26 | Browser-side AI enhancements, history, document tools and utilities | Recorded as merged by user |
| #28 | Local model WASM fallback | Historical experiment; later superseded |
| #29 | Local model output quality adjustments | Recorded as merged by user; still poor output |
| #30 | Short repetitive-output guard | Closed, not merged; superseded by #31 |
| #31 | Remove experimental local model | Last recorded as open draft; current state must be checked |
| #32 | Advanced assistant controls | Confirmed merged by user |
| #33 | AI Writing Studio | Merged into `main` on 25 November 2026 (verified via GitHub PR state) |
| #34 | Central TechNova master document | Merged into `main` on 25 November 2026 (verified before dashboard work) |
| #35 | Browser-based Quiz Generator | Merged into `main` on 25 November 2026; deterministic note-based questions, scoring and explanations; no AI API or backend changes |
| #36 | Personal dashboard refresh | Merged into `main` on 25 November 2026; responsive member workspace, read-only user-scoped totals and saved-event previews; merge verified via GitHub |
| #39 | Personal dashboard workspace refinement | Merged into `main` on 25 November 2026; adds upcoming registrations and recent activity and fixes the registered-events panel |
| #40 | Personal dashboard command-centre enhancement | Merged into `main` on 25 November 2026; searchable directory, local pins/recent pages/notes/widget preferences |
| #41 | Dashboard AI workspace integration | Merged into `main` on 25 November 2026 (verified via GitHub); embeds the existing free assistant and tools in the personal dashboard while retaining the dedicated AI page |
| #42 | Personal dashboard command palette | Merged into `main` on 25 November 2026; local searchable Quick open dialog with Ctrl/Cmd+K and keyboard navigation |
| #43 | Personal dashboard focus workspace | Merged into `main` on 25 November 2026; private browser-local task planner and visual refinements; merge commit `c0d5f3329e68f697a4857bfaa109d063b30727d5` |
| #44 | Expanded personal dashboard workspace | Merged into `main` on 25 November 2026; calendar, habits, notes, insights, projects, local developer utilities, study prompts and community/admin quick links |

| #37 | Admin dashboard refinement and dashboard-first login redirects | Merged into `main` on 25 November 2026; browser/provider QA remains outstanding |
| #38 | Refresh cached authentication script for dashboard redirects | Open draft PR; updates the login and signup script cache version; no auth logic or backend changes |
| #45 | TechNova OS dashboard workspace | Merged into `main` on 25 November 2026; task, study, developer and creative workspace |
| #46 | Phase 2 personal workspace expansion | Merged into `main` on 25 November 2026; recurring tasks, analytics, agenda, notes organisation and multi-file developer studio |
| #47 | TechNova Desktop environment | Merged into `main` on 25 November 2026; authenticated desktop-style workspace and built-in apps |
| #48 | TechNova Desktop boot-screen fix | Merged into `main` on 25 November 2026; corrected hidden boot overlay and refreshed desktop asset cache |
| #49 | Advanced TechNova Browser inside Desktop | Merged into `main` on 25 November 2026; later retired from Desktop by PR #50 |
| #50 | TechNova OS expansion | Merged into `main` on 25 November 2026; twelve requested application areas and optional sync through existing private Storage bucket; no schema/settings changes |
| #51 | TechNova Desktop expansion follow-up fixes | Draft PR; fixes expansion styling, search, Whiteboard export, spreadsheet results and local storage handling; adds optional Gmail OAuth; no deployment |

| #68 | Automatic TechNova welcome emails | Merged into `main`; Production delivery depends on Pages configuration and the deployed email Worker |
| #69 | Onboarding, dashboard simplification and AI consolidation | Merged into `main` with PR #68 |
| #70 | Authentication script service-worker cache fix | Open draft; not merged |
| #71 | Onboarding welcome-email trigger and error handling | Merged into `main` |
| #72 | Original password-reauthentication account deletion flow | Not merged; superseded by PR #76 |
| #73 | Dedicated password reset page | Merged into `main` |
| #74 | Password reset email request from Account Settings | Open draft; not merged |
| #75 | Account deletion password-verification hCaptcha fix | Merged into `main`; later account-deletion flow is documented in PR #76 |
| #76 | Email-confirmed account deletion | Merged into `main`; 10-minute hashed request-token flow |
| #77 | Earlier account security alert email implementation | Merged into `main`; later security-alert work recorded in PR #79 |
| #78 | Original support ticket implementation | Closed/superseded by PR #80 |
| #79 | Account security alert emails | Merged into `main`; Worker deployment and end-to-end email delivery remain to be verified |
| #80 | Support ticket centre and email updates | Merged into `main`; Worker source requires separate deployment |
| #81 | Support ticket email feature files | Merged into `main`; security-review finding on ticket lookup remains to be checked/remediated |

### 10.1 PR #32 — Advanced assistant controls

Recorded branch: `feature/technova-ai-assistant-controls-32`

Changes:
- Answer format selector for paragraphs, bullet points and numbered lines.
- Save selected format in local storage.
- Copy latest assistant answer.
- Download latest assistant answer as TXT.
- Response formatting before rendering.
- QA checklist.

The JavaScript syntax check was recorded as passing. Full browser end-to-end testing was not performed by the assistant. The user subsequently confirmed that PR #32 was merged.

### 10.2 PR #33 — AI Writing Studio

PR: [https://github.com/Elliots-Boys/TechNova/pull/33](https://github.com/Elliots-Boys/TechNova/pull/33)

Branch: `feature/technova-ai-writing-studio-33`

Created: 25 November 2026.

Files:
- `js/ai-writing-studio.js`
- `pages/ai-assistant.html`
- `docs/technova-ai-pr33-qa.md`

Features:
- Basic rule-based spelling and punctuation cleanup.
- Formal/friendly wording substitutions.
- Simplification and concise wording substitutions.
- Lightweight paraphrasing.
- Expansion prompts that ask the writer to add their own evidence/examples rather than inventing facts.
- Copy result, download TXT, use result as input, clear and character counter.
- Local browser processing; no AI API or upload.

Limitations:
- It is not a generative AI model or a full grammar checker.
- It may miss errors or change nuance.
- Users must review the output.
- Manual browser/device testing remains necessary.

PR #33 was subsequently merged into `main` on 25 November 2026. Its original implementation details and limitations remain as described above.

### 10.3 PR #35 — Browser-based Quiz Generator

PR: [https://github.com/Elliots-Boys/TechNova/pull/35](https://github.com/Elliots-Boys/TechNova/pull/35)

Branch: `feature/technova-ai-quiz-generator-35`

Merged into `main` on 25 November 2026 (verified in GitHub).

Files:
- `js/ai-quiz-generator.js`
- `pages/ai-assistant.html`
- `docs/technova-ai-pr35-qa.md`

The generator creates multiple-choice, true/false or mixed revision questions from user-pasted notes, with heuristic difficulty, answer checking, explanations, progress and scoring. It runs in the browser and does not upload or persist source text. It is a deterministic revision aid, not a generative AI model; generated questions can be awkward or ambiguous and should be checked against the source notes. Browser/device regression testing remains a manual QA task.

## 11. Dashboard refresh — approved direction

On 25 November 2026, the user approved improving both dashboards in separate PRs, with the personal dashboard first.

- **Personal dashboard:** PR #36 (`feature/technova-personal-dashboard-36`) was merged into `main` on 25 November 2026 (verified via GitHub). It refreshes `pages/dashboard.html` as a responsive member workspace with account identity/profile, user-scoped read-only registration and saved-event totals, registered-event activity, saved-event previews and links to existing TechNova areas. Browser/device QA remains a manual check.
- **Admin dashboard:** PR #37 is the separate follow-up for `pages/admin.html`. It refines the existing administrator workspace rather than replacing its existing event, user, registration, article, quiz, website-content and audit-log tools. The existing `checkAdmin()` role verification remains in place.

Dashboard work must preserve existing account/authentication behaviour, avoid fake activity or fabricated statistics, keep user-scoped data protected by existing RLS, and avoid backend changes unless the user separately approves them. Every feature PR must update this master document in that same PR.

## 12. Admin dashboard and authentication routing

The admin dashboard remains in `pages/admin.html` and retains its existing feature areas: overview metrics, event management, user/profile management, registrations, articles, quiz management, website content and administrator activity.

PR #37 refines the existing administrator workspace with:
- A control-centre introduction and a link back to the personal dashboard.
- A manual refresh button that calls the existing data-loading flow and prevents overlapping refreshes.
- A visible last-refreshed status.
- Sticky, horizontally scrollable section tabs on smaller screens, with an accessible current-tab indicator.
- Improved spacing, card hierarchy, keyboard focus, hover and reduced-motion behaviour.

The existing `checkAdmin()` check remains responsible for requiring an authenticated user and a `user_roles.role` value of `admin` before administrator data is loaded. The refresh action does not add database writes or replace the existing permission checks.

PR #37 also changes the default return destination in `js/auth.js` to `/pages/dashboard.html` for email and OAuth sign-in when no explicit destination is supplied. An already signed-in visitor opening the login form is sent to the same default destination. Explicit same-origin OAuth `redirect` requests and the existing `next=events.html` / `next=google-drive.html` flows are retained. Password-reset URLs are exempt from the automatic login-page redirect.

No Supabase schema, RLS policy, settings, Edge Function, production data or deployment changes are included. Provider OAuth and browser-session behaviour require manual preview testing.


These instructions reflect the user's explicit preferences.

1. **Inspect first.** Check the current repository, target files, current branch/base and related features before editing.2. **One feature at a time.** Finish the current PR review/merge cycle before starting the next roadmap feature, unless the user explicitly approves a different approach.
3. **Separate branches and PRs.** Keep each feature isolated and reviewable.4. **User controls merging.** Create the PR; the user reviews and merges it.
5. **No production deployment without explicit permission.**
6. **No Supabase/backend changes without separate explicit approval.**
7. **Dashboard work is separately scoped.** The personal dashboard is first; the admin dashboard follows in its own PR after review/merge.
8. **No unrelated refactoring.** Change only files required for the approved scope.
9. **Preserve existing functionality.** Consider chat, history, uploads, assistant tools, navigation and other site features when regression testing.
10. **Be honest about testing.** Distinguish syntax checks, static inspection, automated tests, manual browser tests and production verification. Never claim a test passed if it was not run.
11. **Verify previews.** Do not invent or assume Cloudflare preview URLs. Confirm a preview deployment exists and is accessible before sharing it as verified.
12. **Explain trade-offs.** Clearly identify local processing, external services, data retention and feature limitations.

### 11.1 Suggested PR checklist

- [ ] Confirm the current PR/feature has been approved to proceed.
- [ ] Inspect latest `main` and relevant source files.
- [ ] Create a feature-specific branch from the correct base.
- [ ] Implement only the agreed scope.
- [ ] Review the diff for accidental/unrelated changes.
- [ ] Run relevant syntax, build and automated checks where available.
- [ ] Perform browser tests where possible; otherwise provide honest manual QA steps.
- [ ] Check responsive layout and keyboard/accessibility basics.
- [ ] Check for secrets, unnecessary external requests and privacy concerns.
- [ ] Add/update QA documentation.
- [ ] Open a draft PR with scope, limitations and test evidence.
- [ ] Verify any Cloudflare preview before sharing it.
- [ ] Wait for the user to review and merge.
- [ ] Update this master document in the same PR with the feature scope, files, decisions, testing and PR link/status; update the record again when merge/deployment is verified.

## 13. Non-negotiable development workflow

1. Use a separate feature branch and pull request for each independently reviewable change.
2. Preserve existing working features and keep changes within the approved scope.
3. Do not merge PRs or deploy to production unless the user explicitly asks.
4. Do not change Supabase schema, policies, settings, Edge Functions or production data without separate explicit approval.
5. Include a QA checklist and state honestly which checks were performed versus which require browser/manual testing.
6. Update `TECHNOVA_MASTER_DOCUMENT.md` inside every PR, including its scope, files, decisions, validation, PR link and accurate open/merged/deployed status.
7. When merge or deployment status changes, update the master document in the next relevant PR.

## 14. SEO and public discovery

Historical work included:
- `robots.txt`
- `sitemap.xml`
- Google Search Console setup and checks.

The repository's `robots.txt` points to:

`https://technova-bmm.pages.dev/sitemap.xml`

The sitemap lists the site's public pages.

An earlier Search Console check had not yet returned performance data. Re-check Search Console for current indexing, clicks, impressions, coverage and sitemap status before drawing conclusions.

## 15. Known gaps and items requiring verification

This section intentionally records uncertainty so historical notes are not mistaken for current truth.

| Item | What is known | What to verify |
|---|---|---|
| PR #24 | Knowledge-bank expansion was proposed | Current PR/commit and merge status |
| PR #31 | Model removal PR was previously open/draft | Current PR status and whether removal is in main |
| PR #36 | Personal dashboard refresh | Merged into `main` on 25 November 2026; browser/device QA outstanding |
| PR #39 | Personal dashboard workspace refinement | Merged into `main` on 25 November 2026; browser/device QA remains outstanding |
| PR #40 | Personal dashboard command-centre enhancement | Merged into `main` on 25 November 2026; browser/device and signed-in account QA remain outstanding |
| PR #37 | Admin dashboard refinement and dashboard-first login redirects | Merged into `main` on 25 November 2026; browser QA outstanding |
| PR #43 | Personal dashboard focus workspace | Merged into `main` on 25 November 2026; browser QA outstanding; no backend changes |
| Admin dashboard | Existing `pages/admin.html` includes overview, user, event, registration, article, quiz, website and activity sections; PR #37 refines its workspace UI and refresh flow | Browser QA outstanding |
| Login destination | PR #37 changes the default post-login destination to `pages/dashboard.html`; explicit same-origin OAuth redirects and supported `next` destinations remain | Test email and each configured OAuth provider on preview/live domains |
| Community | Earlier review found no complete post/reply forum | Current implementation |
| OAuth providers | Roblox/Telegram and other providers were discussed | Actual Supabase provider configuration and live flows |
| OAuth app authorisation | Consent, authorised-app and developer pages exist | Full OAuth protocol, callback, scopes and security validation |
| AI knowledge bank | 19 local entries and empty Supabase table were recorded on 23 Nov | Current local entries and current table contents |
| Server-side AI function | Function existed but was disconnected at the time | Current function deployment and integration |
| Database warnings | Historical warnings were noted | Current database advisor/security state |
| Cloudflare Worker | Historical deployment was discussed | Current Worker name, code, bindings and status |
| Search Console | Setup/checks were discussed | Current verification and performance data |
| Browser storage | AI chat/document work used local browser processing | Current retention, clearing and export behaviour |

## 16. Change log for this master document

| Date | Update |
|---|---|
| 7 Dec 2026 | Corrected PR #68–#81 statuses; restored Section 49 for email-confirmed account deletion; refreshed Section 50 for security alerts; restored Section 51 for support tickets; recorded outstanding Worker deployment and support-endpoint security-review checks. |
| 25 Nov 2026 | Consolidated project identity, infrastructure, page map, historical architecture decisions, AI roadmap, PR history, development rules and verification gaps from available project context and repository inspection. |
| 25 Nov 2026 | Verified PRs #33–#37 merged into `main`; PR #36 personal dashboard and PR #37 admin dashboard/auth routing are merged. |
| 25 Nov 2026 | Verified PRs #40–#43 merged into `main`; PR #43 adds a browser-local focus planner to the personal dashboard. |
| 25 Nov 2026 | PR #44 merged with calendar, habit, notes, insights, project, developer, study and community workspace widgets; no Cloudflare deployment. |
| 25 Nov 2026 | PRs #45–#48 verified merged; TechNova OS, Phase 2 workspace, Desktop environment and Desktop boot-screen fix are recorded as merged. |
| 25 Nov 2026 | PR #49 merged with the advanced browser-based TechNova Browser; its iframe limitations led to its later removal from Desktop in PR #50. |

---

## 17. Instructions for future maintainers and AI assistants

Before making a TechNova change:
1. Read this document.
2. Check the live repository and current PR state; this document is a project memory, not a substitute for current GitHub state.
3. Confirm the requested scope with the user's existing decisions.
4. Do not infer that a planned or historical feature is live.
5. Follow the development workflow in Section 13.
6. Update this document when a meaningful decision or project state changes.

**When uncertain, preserve the existing implementation and ask before changing infrastructure, Supabase, authentication, the dashboard, or production.**

## 18. Personal dashboard command-centre enhancement (PR #40)

The user clarified that the dashboard is the signed-in landing page for TechNova, not a replacement for the rest of the website. All existing public/member pages and the normal site navigation must remain available. The personal dashboard is being expanded as a command centre while the separate administrator dashboard remains separate.

Planned/implemented scope on branch `feature/technova-personal-dashboard-command-centre-40`:
- Rework the personal dashboard visual hierarchy into a responsive command-centre layout while retaining the existing TechNova header, logout control, footer and account sign-in guard.
- Add a searchable, category-filtered directory of existing TechNova pages and tools, with a link to the full site map.
- Add locally saved pinned shortcuts and a recently opened list.
- Add a browser-local quick note and controls to show/hide supported dashboard widgets.
- Retain a preview of the user's saved events using the existing saved-events helper.
- Retain read-only, authenticated-user-scoped registration and saved-event counts, event previews and the existing admin role lookup.
- Keep the normal website pages, their routes, and the admin dashboard implementation unchanged.

Privacy/technical boundaries:
- Pins, recent dashboard links, widget visibility and the quick note are stored in the current browser only; they are not synced to Supabase or another device.
- No new backend writes, schema/RLS changes, settings changes, Edge Functions, credentials, or external services.
- No production deployment. Browser/device QA remains required.

Pull request: [#40 — Turn the personal dashboard into a TechNova command centre](https://github.com/Elliots-Boys/TechNova/pull/40). It was merged into `main` on 25 November 2026 (verified via GitHub). Browser/device and signed-in account QA remain outstanding; no production deployment was performed.


## 19. Dashboard AI workspace integration (PR #41)

The user requested that the existing TechNova AI assistant be built into the signed-in personal dashboard while keeping its dedicated page. PR #40 was confirmed merged before this work began. PR #41 is built on a new branch from `main`.

Scope:
- Add an integrated AI chat panel directly below the dashboard hero, with suggested prompts and a link to the full dedicated AI Assistant page.
- Load the existing `js/ai-assistant.js` and `js/ai-enhancements.js` on the dashboard, reusing the current free wordbank, document tools, calculations, conversions, public lookups, chat history, answer formatting and export controls.
- Add a Personalise toggle for the integrated AI panel.
- Retain the dedicated `pages/ai-assistant.html` page and do not modify its implementation.
- Bump dashboard/assistant script cache versions for the new dashboard integration.

Important limitations and privacy:
- This is the existing free browser-based assistant, not a newly connected generative AI model or paid provider.
- Document operations remain local and extractive/keyword based; scanned PDF OCR is not included.
- Existing assistant features may call public services such as Wikipedia, Open-Meteo and Frankfurter only when the corresponding tool is requested; weather asks for browser location permission.
- No Supabase schema, RLS, settings, Edge Functions, credentials, production data, other pages or admin dashboard changes.
- No Cloudflare deployment. Signed-in browser and device QA is required.

Pull request: [#41 — Embed the TechNova AI assistant in the personal dashboard](https://github.com/Elliots-Boys/TechNova/pull/41). It was merged into `main` on 25 November 2026 (verified via GitHub). Browser/device and signed-in account QA remain outstanding; no production deployment was performed.

## 20. Personal dashboard command palette (PR #42)

PR #41 was verified merged into `main` before this follow-up. PR #42 adds a fast launcher to the personal dashboard without replacing the existing Explore TechNova directory or site navigation.

Scope:
- Add a Quick open button and a keyboard shortcut (Ctrl+K on Windows/Linux; Cmd+K on macOS).
- Provide a native accessible dialog with live search over the existing dashboard page directory.
- Support keyboard selection with Arrow Up/Down, Enter to open and Escape to close.
- Record destinations opened through the palette in the existing browser-local Recently opened list.
- Retain all existing page routes, pins, filters, dashboard widgets, assistant, events and account controls.

Privacy and technical boundaries:
- Search is performed locally against existing `data-app-link` elements. No search terms or usage data are sent to a server.
- Reuses existing browser-local recent-page storage; no new persistence or external library.
- No Supabase schema, RLS, settings, Edge Functions, credentials, production data, admin dashboard or other site page changes.
- No Cloudflare deployment. Keyboard, screen-reader, responsive and signed-in browser QA remain required.

Pull request: [#42 — Add a keyboard-accessible dashboard command palette](https://github.com/Elliots-Boys/TechNova/pull/42). Merged into `main` on 25 November 2026 (verified via GitHub). Browser keyboard, screen-reader and responsive QA remain outstanding; no production deployment was performed.

## 21. Personal dashboard focus workspace (PR #43)

PR #42 was verified merged into `main` before this follow-up. PR #43 expands the personal workspace with a private task planner and a more polished command-centre presentation.

Scope:
- Add a Focus board with task creation, optional due dates, completion toggles, individual deletion, clearing completed tasks and a completion progress indicator.
- Sort active tasks before completed tasks, then by due date and creation order.
- Add a Personalise visibility control for the Focus planner.
- Refine the existing dashboard hero, visual depth, stat cards and focus-panel responsive layout.
- Bump the dashboard script cache version and add a manual QA checklist.

Privacy and technical boundaries:
- Tasks are stored in the current browser only under `technova.dashboard.tasks.v1`; they are not synced to Supabase or another device.
- The board allows up to 50 tasks and uses safe DOM text rendering.
- Existing AI assistant, command palette, directory, events, pins, notes, account and admin-role checks are retained.
- No Supabase schema, RLS, settings, Edge Functions, credentials, production data, admin dashboard or other page changes.
- No Cloudflare deployment. Signed-in browser, mobile, keyboard and screen-reader QA remain required.

Pull request: [#43 — Add a personal focus planner to the TechNova dashboard](https://github.com/Elliots-Boys/TechNova/pull/43). Merged into `main` on 25 November 2026 (verified via GitHub; merge commit `c0d5f3329e68f697a4857bfaa109d063b30727d5`). No Cloudflare deployment was performed.

## 22. Expanded personal dashboard workspace (PR #44)

The user requested that the dashboard receive the full set of suggested personal workspace additions. PR #43 was inspected and verified merged into `main` before this work began. The new implementation is isolated on branch `feature/technova-dashboard-complete-workspace-44`.

Scope:
- Add a personal calendar widget with month navigation, date selection, browser-local reminders, markers/list entries for due dates from the existing Focus task board, and markers/list entries for the user's existing registered TechNova events.
- Add a habit tracker with daily check-ins, current streaks, a maximum of 12 habits and local persistence.
- Add a multi-note workspace with note creation, editing, search, deletion and TXT export; retain the existing quick scratchpad separately.
- Add personal insights calculated from real local task, habit, reminder and project records, plus the existing signed-in account registration/saved-event totals.
- Add a lightweight local project list with Planning, In progress, On hold and Complete stages.
- Add local developer utilities for JSON formatting/minification/validation and colour selection/HEX copying, plus links to existing developer tools.
- Add study prompt buttons that prefill the existing TechNova Assistant, plus links to existing Learning/Academy content.
- Add a community and spaces hub linking to existing Community, Ideas, Leaderboard, Showcase, Directory, Learning, Private Cloud and Google Drive pages.
- Add administrator quick links to existing admin pages only after the existing role check succeeds. The admin panel is deliberately excluded from ordinary widget visibility toggles so a non-admin cannot reveal it by changing Personalise settings.
- Add Personalise toggles for the new member-facing widgets and a manual QA checklist.
Files:
- `pages/dashboard.html`- `js/dashboard-workspace.js`
- `js/dashboard.js` (dispatches the already-loaded, read-only user-scoped registration records to the calendar widget)
- `docs/technova-dashboard-complete-workspace-pr44-qa.md`
- `TECHNOVA_MASTER_DOCUMENT.md`

Privacy, architecture and limitations:
- Calendar reminders, habits, notes and projects are stored only in the current browser's local storage. They are not synced to Supabase or other devices.
- Insights use actual local workspace records and the dashboard's existing read-only, user-scoped account totals. No fabricated statistics are introduced.
- JSON formatting parses and serialises data; it does not execute code. The study controls only prefill the existing free browser-based assistant; they do not add a generative model.
- Community, Academy, cloud storage, and advanced developer tools are linked to existing pages. This dashboard PR does not create a new discussion forum, messaging system, app store, cloud-sync service, new courses, or server-side community features.
- Admin quick links are navigation only; the destination pages keep their own permission checks.
- No Supabase schema, RLS, settings, Edge Functions, credentials, production data, other page implementations, or Cloudflare deployment changes. The existing registrations query remains read-only and user-scoped.
- JavaScript syntax and static markup checks passed before PR creation. Real signed-in browser, responsive, keyboard and screen-reader testing remains a manual QA requirement.

Pull request: [#44 — Expand the TechNova personal dashboard into a complete workspace](https://github.com/Elliots-Boys/TechNova/pull/44). GitHub confirms it was merged into `main` on 25 November 2026 (merge commit `28768a5314549178bf51423c64540750d06ad6cd`). No Cloudflare deployment was performed or authorised.


## 23. TechNova OS dashboard workspace (PR #45)

PR #44 was verified merged into `main` on 25 November 2026 before this follow-up. PR #45 adds a cohesive personal productivity, study, developer and creative workspace to the existing signed-in dashboard.

Scope:
- Add a Kanban task manager that reuses `technova.dashboard.tasks.v1`, preserving the existing Focus planner's tasks and completion state while adding To do / In progress / Done lanes, priorities, due dates and drag/drop.
- Add a 25-minute focus timer with pause/resume/reset.
- Add a browser-local weekly study timetable.
- Add browser-local flashcards and manually entered grade records.
- Add a notification centre derived from due tasks and existing calendar reminders; notifications can be dismissed locally.
- Add global local search across existing dashboard page links and local task/note/project/habit/calendar records, plus Ctrl+/ focus shortcut.
- Add draggable dashboard OS widget layout with locally persisted order and reset.
- Add JSON backup export and validated restore for an explicit allow-list of dashboard-local storage keys.
- Add a developer studio with HTML/CSS/JavaScript editors, sandboxed iframe preview and HTML download.
- Add a creative poster generator with PNG export.
- Add a QA checklist.

Files:
- `pages/dashboard.html`
- `js/dashboard-os.js`
- `docs/technova-os-workspace-pr45-qa.md`
- `TECHNOVA_MASTER_DOCUMENT.md`

Privacy, architecture and limitations:
- All new records remain in browser local storage; no new Supabase tables, writes, RLS or settings are introduced.
- Backup exports can contain personal workspace information; users should store the downloaded file carefully. Restore validates the backup format, version, file size and storage-key allow-list before writing.
- Notifications are generated from local tasks and reminders; they are not remote push notifications.
- The focus timer requires the dashboard tab to remain open.
- Grade records are manually entered and are not official academic records.
- The developer preview uses a sandboxed iframe without same-origin permission; the preview remains an isolated coding aid, not a hosted deployment service.
- Existing account data, admin role checks, AI assistant and other dashboard widgets are retained.
- No Cloudflare deployment.

Validation:
- JavaScript syntax parsing and static ID/reference checks performed before PR creation; manual browser, keyboard, responsive, signed-in account and screen-reader QA remain outstanding.

Pull request: [#45 — Build TechNova OS into the personal dashboard](https://github.com/Elliots-Boys/TechNova/pull/45). Merged into `main` on 25 November 2026 (verified via GitHub). No Cloudflare deployment was performed.


## 24. Phase 2 personal workspace expansion (PR #46)

PR #45 was verified merged into `main` on 25 November 2026 before this follow-up. PR #46 expands the existing TechNova OS without changing authentication, public pages, the administrator dashboard or backend services.

Scope:
- Add advanced task views with local search, status and priority filters, subtask tracking, and recurring task templates. Recurring templates create the next dated task when the user chooses; they do not silently generate tasks in the background.
- Record completed 25-minute focus sessions locally and show task completion, grade average, total focus minutes and a seven-day focus chart using actual saved records.
- Add a smart 14-day agenda combining due tasks, calendar reminders and weekly timetable sessions.
- Add folders and comma-separated tags to existing notes, with folder and tag filters. Existing note content and storage are preserved.
- Expand the developer studio with a multi-file project workspace, path-based folders, isolated live preview, individual file download, portable JSON export and ZIP export.
- Add local personalisation controls for Midnight/Aurora/Light themes, accent colour, panel density and workspace width.
- Add a QA checklist.

Files:
- `pages/dashboard.html`
- `js/dashboard-os.js`
- `js/dashboard-phase2.js`
- `docs/technova-phase-two-workspace-pr46-qa.md`
- `TECHNOVA_MASTER_DOCUMENT.md`

Privacy and technical boundaries:
- New task templates, subtask metadata, focus-session history, developer project files and personalisation settings are stored in this browser only.
- Focus-session analytics begin when the updated timer records completed sessions; earlier timer sessions are not reconstructed.
- The agenda is a local 14-day view, not a remote calendar integration or push-notification service.
- Notes folders and tags extend the existing local notes records; rich-text formatting and note attachments are not included in this increment.
- The developer studio supports multiple named files and ZIP export, but it remains a lightweight editor rather than a full IDE; syntax highlighting, package installation and hosted deployment are not included. The preview uses a sandboxed iframe.
- ZIP creation is performed in the browser and includes the project's text files. Project JSON export remains available as an additional portable format.
- No Supabase schema, RLS, settings, Edge Functions, credentials, production data, authentication, admin dashboard or Cloudflare deployment changes.

Validation:
- JavaScript syntax parsing and static markup checks were performed before PR creation.
- Manual signed-in browser testing, ZIP extraction verification, responsive checks, keyboard testing and screen-reader testing remain required.

Pull request: [#46 — Expand TechNova OS with Phase 2 workspace tools](https://github.com/Elliots-Boys/TechNova/pull/46). Merged into `main` on 25 November 2026 (verified via GitHub). No Cloudflare deployment was performed.


## 25. TechNova Desktop environment (PR #47)

PR #47 creates a separate authenticated desktop-style workspace at `pages/desktop.html`, linked from the existing personal dashboard. It is an application-style environment within the browser, not a replacement for the operating system or a native desktop installer.

Applications included:
- Desktop home, app launcher, dock and taskbar, application search, and resizable/draggable app windows with minimise, maximise and close controls.
- Developer Studio with a local multi-file project, nested file paths, sandboxed preview, individual file downloads and browser-generated ZIP export.
- Project Manager with project deadlines, per-project tasks, a three-stage board and completion progress.
- Calendar & Planner with monthly navigation, date selection and locally stored events/reminders.
- Knowledge Centre with searchable notes, folders, tags, Markdown/plain-text editing, deletion and Markdown export.
- Analytics Centre with local project, task, note and focus-session metrics and a seven-day focus chart.
- Personalisation Centre with theme, accent, wallpaper, density and reduced-motion settings.
- File Manager using IndexedDB for files imported by the user, with folder labels, search, download and deletion. Existing Google Drive and Cloud Manager pages are linked for their separately configured services.
- AI & Study Centre with local flashcards and manually entered grade records, plus a link to the existing TechNova AI Assistant for its current study and document tools.
- Notification Centre deriving in-app reminders from local project deadlines, existing personal tasks and calendar entries.
- Extensions Marketplace to enable/disable built-in desktop modules. It does not install or execute arbitrary third-party code.

Privacy and technical boundaries:
- The desktop checks for an existing Supabase Auth session and redirects signed-out visitors to the existing login page. It does not change authentication configuration or roles.
- Desktop projects, calendar entries, notes, study cards, grade records, extension choices and preferences are stored in this browser. Imported files are stored in browser IndexedDB.
- The File Manager is a local browser library. Cloud storage remains accessible through the existing Google Drive and Cloud Manager pages; this PR does not create cloud synchronisation or copy local files to Supabase.
- The AI & Study Centre links to the existing assistant; it does not claim that the deterministic browser assistant is a new generative model.
- Notifications are in-app reminders, not remote push notifications.
- The extension marketplace only toggles built-in modules; there is no third-party code marketplace or plugin execution.
- Developer preview runs in a sandboxed iframe. Projects are not hosted or deployed by the editor.
- No Supabase schema, RLS, settings, Edge Functions, credentials, production data, admin dashboard or Cloudflare deployment changes.

Files:
- `pages/desktop.html`
- `css/technova-desktop.css`
- `js/technova-desktop.js`
- `pages/dashboard.html` (link to the desktop)
- `docs/technova-desktop-pr47-qa.md`
- `TECHNOVA_MASTER_DOCUMENT.md`

Validation:
- JavaScript syntax parsing, static HTML ID checks and module-link checks are performed before PR creation.
- Signed-in browser testing, file import/download checks, ZIP extraction, responsive layout, keyboard navigation and screen-reader QA remain to be completed manually.

Pull request: [#47 — Build TechNova Desktop with integrated workspace apps](https://github.com/Elliots-Boys/TechNova/pull/47). Merged into `main` on 25 November 2026 (verified via GitHub). No Cloudflare deployment was performed.


## 26. TechNova Desktop boot-screen fix (PR #48)

The initial Desktop release had a CSS visibility bug: the boot screen used `.tn-boot { display: grid; }`, which overrode the browser's default hidden-element styling. JavaScript set the boot screen's `hidden` property after startup, but the CSS rule kept the startup overlay visible, making the desktop appear not to open.

PR #48 adds an explicit `.tn-boot[hidden] { display: none !important; }` rule so the startup overlay is removed when authentication and initialisation complete. It also bumps the desktop stylesheet and script cache versions to avoid stale cached assets.

Scope is limited to the desktop startup display and asset cache versions. No authentication logic, application data, Supabase configuration, Cloudflare deployment or other pages are changed. Validation includes a static check that the hidden-state override exists and that both asset versions are bumped; signed-in browser verification remains required.

Pull request: [#48 — Fix TechNova Desktop startup overlay](https://github.com/Elliots-Boys/TechNova/pull/48). Merged into `main` on 25 November 2026 (verified via GitHub; merge commit `413da84fc0902ad53b693e9b39f19c2ff718d23d`). No Cloudflare deployment was performed.


## 27. TechNova Browser inside Desktop (PR #49)

PR #49 adds TechNova Browser as a built-in application inside the authenticated Desktop at `pages/desktop.html`. It is a browser-based web viewer running inside the existing Cloudflare Pages site, not a standalone Chromium engine or native browser installation.

Features:
- Multiple in-app tabs, each with its own embedded browsing frame and tab-local back/forward navigation for addresses entered through the TechNova Browser controls.
- Address bar that accepts HTTP(S) website addresses or search text, with DuckDuckGo, Bing and Google search choices.
- Reload and start-page controls, TechNova quick links, bookmark current page, bookmark list and removable bookmarks.
- Browser-local history list and clear-history action.
- Optional “Don't save local history” session toggle. This suppresses TechNova Browser's own history writes for the current session; it does not make network activity anonymous, clear website cookies, or prevent websites/network providers from observing connections.
- Open current page externally for websites that refuse iframe embedding.
- Responsive controls and styles aligned with Desktop themes.

Security, privacy and limitations:
- Embedded pages run in a sandboxed cross-origin iframe without `allow-same-origin`; forms, scripts, popups and downloads are permitted where the embedded site supports them. This is a compatibility/security trade-off, not a full browser isolation boundary.
- Websites can block embedding with CSP `frame-ancestors` or `X-Frame-Options`; some sites may also require browser features that a sandboxed iframe does not provide. Those sites must be opened in the user's normal browser.
- Back/forward tracks URLs submitted through the TechNova Browser address bar. Navigation performed internally by a cross-origin website cannot reliably be read or added to TechNova's address history.
- Downloads started by an embedded third-party page are handled by the normal browser and cannot be comprehensively listed or controlled by this app.
- Bookmarks and normal history are stored in this browser's local storage, not synced to Supabase or other devices. Private-session mode only suppresses this app's history writes; it is not equivalent to browser incognito mode.
- No proxy, remote browsing service, Chromium engine, browser extension execution, cookie manager, password manager, or cross-device sync is added.
- No Supabase schema, RLS, settings, Edge Functions, credentials, production data, admin dashboard or unrelated pages are changed.
- No Cloudflare deployment is performed. User review and merge remain required.

Files:
- `pages/desktop.html`
- `js/technova-desktop.js`
- `js/technova-browser.js`
- `css/technova-desktop.css`
- `docs/technova-browser-pr49-qa.md`
- `TECHNOVA_MASTER_DOCUMENT.md`

Validation:
- JavaScript syntax parsing and static markup/ID checks are performed before PR creation.
- Manual signed-in browser testing, cross-origin embedding checks, tab/history/bookmark behaviour, private-session behaviour, download fallback, responsive layout, keyboard navigation and screen-reader QA remain required.

Pull request: [#49 — Add the advanced TechNova Browser to Desktop](https://github.com/Elliots-Boys/TechNova/pull/49). Merged into `main` on 25 November 2026 (merge commit `72217023cbfa3b4e934b1b55439468e72b2b96ee`). The Browser UI and runtime are subsequently removed from the Desktop by the unified OS expansion in PR #50.



---

## 28. TechNova OS Expansion — unified desktop application suite

**Status:** Merged into `main` by PR #50 on 25 November 2026; no Cloudflare deployment was performed.

### Scope

One integrated PR adds the following built-in Desktop applications and system features:

1. **TechNova App Store:** curated built-in application catalogue with enable/disable controls. It does not execute arbitrary third-party extensions.
2. **Virtual Desktops:** separate workspaces, create/rename/delete, window assignment and Ctrl+Alt+Arrow navigation.
3. **Whiteboard Studio:** pointer/touch drawing, sticky notes, local persistence and PNG export.4. **Document Studio:** lightweight rich-text editor, saved documents, HTML/TXT export and print-to-PDF.
5. **Spreadsheet Studio:** editable grid, cell references, basic arithmetic, SUM/AVERAGE/MIN/MAX ranges, row/column expansion and CSV export.
6. **API Studio:** browser-origin HTTP requests, JSON headers/body, response inspection and saved request collections; CORS restrictions apply.
7. **Desktop Widgets:** local clock/calendar/task/quick-note widgets, hide/show and drag-to-reorder.8. **Control Centre:** appearance settings, reduced motion, local backup/restore, clear expansion data and optional cloud sync controls.
9. **Media Centre:** local audio/video library stored in IndexedDB and playback through browser-supported media elements.
10. **Website Designer:** editable page sections, sandboxed preview and standalone HTML download; no hosting/deployment.
11. **Mail Centre:** local draft manager plus optional Gmail inbox reading and plain-text sending through Google Identity Services. A Google OAuth Web Client ID is entered by the user and stored locally; access tokens remain in memory and are not synced to Supabase. No client secret is embedded. Gmail attachments are not supported.
12. **Storage Manager 2.0:** local IndexedDB file library plus list/upload/download/delete in the existing private `user-files` Supabase Storage bucket, using the existing user-folder ownership policies.

### Shared desktop architecture

- Extends the existing application registry and window manager; multiple windows can remain open and be moved/minimised/maximised.
- Workspace assignment is stored locally and windows are shown only in the active virtual desktop; assignments and quick-note data are included in optional workspace sync and manual backup.
- All expansion applications are loaded from a single `js/technova-os-expansion.js` module after the existing Desktop shell.
- The former Browser window markup and Browser script include are removed from `pages/desktop.html`; the obsolete Browser application is removed from the launcher registry. The historical Browser source/PR remains part of Git history.
- Existing Desktop apps and sign-in guard are retained.

### Optional Supabase sync

- Uses the existing Supabase project and existing `user-files` private Storage bucket.
- Structured app records are stored as JSON objects in the existing private `user-files` Storage bucket under the authenticated user's `<user-id>/desktop-sync/` prefix. API request collections remain local-only so credentials are not automatically synchronised.
- Cloud sync is opt-in and disabled by default. The existing bucket's authenticated user-folder Storage policies provide ownership isolation; no service-role key or secret is exposed to the browser. API request headers with credential-like names are excluded from saved collections.
- The existing bucket's private setting, file-size limit and allowed MIME types are reused. No new bucket, Storage policy, database table, RLS policy, Edge Function or project setting is introduced.
- File blobs uploaded through Storage Manager 2.0 are stored separately under the authenticated user's `<user-id>/desktop/` prefix. Local-first features continue to work if cloud requests fail.
- No service-role key, secret key, provider password or API credential is embedded in frontend code.

### Limitations and verification

- Document Studio is not a full Microsoft Word replacement; DOCX export is not included.
- Spreadsheet formulas are intentionally limited; not Excel-compatible.
- API Studio can be blocked by browser CORS and should not store secrets in collections.
- Media playback depends on browser codec support and does not bypass DRM.
- Website Designer creates static files; it does not publish websites.
- Mail Centre supports local drafts and optional Gmail inbox reading/plain-text sending through Google Identity Services. Google Cloud OAuth configuration is required; attachments are not supported.
- Supabase cloud sync uses the existing private Storage bucket and must be tested with two separate signed-in accounts to confirm isolation. No live database schema or settings are changed by this PR.
- Follow-up fixes add the missing expansion-app styling, correct desktop search launcher behaviour, include sticky notes in Whiteboard PNG exports, expose spreadsheet formula results, harden IndexedDB transaction completion, and persist virtual-desktop assignments in cloud sync/backup.
- Manual signed-in browser, responsive, accessibility, Gmail OAuth, two-account Storage isolation and cloud sync tests remain required; see `docs/technova-os-expansion-pr50-qa.md`.

### Files

- `pages/desktop.html`
- `js/technova-desktop.js`
- `js/technova-os-expansion.js`
- `css/technova-desktop.css`
- `docs/technova-os-expansion-pr50-qa.md`
- `docs/technova-gmail-oauth-setup.md`
- `TECHNOVA_MASTER_DOCUMENT.md`

### Pull request

[PR #50 — Expand TechNova Desktop into a full operating environment](https://github.com/Elliots-Boys/TechNova/pull/50). Status: merged into `main` on 25 November 2026 (merge commit `cdd3afeb9db477552798de949b98c8d644515656`).


---

## 29. TechNova Desktop expansion follow-up fixes (PR #52)

**Status:** Open draft pull request [#52](https://github.com/Elliots-Boys/TechNova/pull/52), created from the merged PR #50 baseline. Not merged and not deployed.

### Fixes and additions

- Adds responsive styling for all twelve expansion applications, including Whiteboard, Document Studio, Spreadsheet Studio, API Studio, widgets, Media Centre, Website Designer, Mail Centre and Storage Manager 2.0.
- Fixes desktop search so the launcher stays open while typing.
- Includes sticky-note content in Whiteboard PNG exports.
- Displays calculated spreadsheet formula results, normalises cell references and rejects oversized formula ranges.
- Waits for IndexedDB transactions to complete, improves local media import/clear handling and clears the stored Gmail client ID and widget quick note when expansion data is cleared.
- Includes virtual desktop assignments and quick-note content in optional cloud sync and manual workspace backups.
- Adds optional Gmail inbox reading and plain-text sending through Google Identity Services. The user enters a public Google OAuth Web Client ID in Mail Centre; access tokens stay in memory and are not stored in TechNova or Supabase. Attachments are not supported.
- Adds `docs/technova-gmail-oauth-setup.md` with Google Cloud setup instructions.

### Owner setup required for Gmail

- Enable Gmail API in Google Cloud, configure the OAuth consent screen, add `gmail.readonly` and `gmail.send`, create a Web application OAuth client, and authorise the exact TechNova JavaScript origin.
- Enter only the OAuth Client ID in Mail Centre. Never enter or commit a Google client secret.
- Google may require OAuth verification for public production access because Gmail scopes include restricted/sensitive access. Until the owner configures Google Cloud and PR #52 is merged and deployed, local drafts remain available and the other Desktop apps continue to work.

### Scope and verification

- No Supabase schema, Storage bucket, Storage policy, Auth setting, project setting, Edge Function or production record is changed.
- No Cloudflare deployment is performed. The user retains review and merge control.
- JavaScript syntax checks, static ID checks, app registry checks, Browser-removal checks and CSS brace checks passed. Real browser interaction, Gmail OAuth, mobile/accessibility and two-account Storage isolation tests remain outstanding.

### Pull request

[PR #52 — Fix and complete TechNova Desktop expansion](https://github.com/Elliots-Boys/TechNova/pull/52). Status: open draft; not merged or deployed.

---

## 30. README Gmail setup documentation (PR #56)

**Status:** Documentation-only pull request, prepared separately for user review. Not merged and not deployed.

- Replaces the placeholder README with a concise project introduction, TechNova Desktop overview, project links and documentation links.
- Adds an optional Gmail connection section that explains Google Cloud project setup, Gmail API enablement, the two required Gmail scopes, Web OAuth Client ID creation, the authorised JavaScript origin and test-user configuration.
- Clearly states that Gmail support is being added in PR #52 and will not be available on the live site until PR #52 is merged and the updated site is deployed.
- Warns users never to publish or commit a Google Client Secret and links to the detailed `docs/technova-gmail-oauth-setup.md` guide.
- No application code, Supabase configuration/schema, Cloudflare settings or deployment is changed.

Pull request: [#56 — Document TechNova Gmail setup in README](https://github.com/Elliots-Boys/TechNova/pull/56). Status: open draft; not merged or deployed.


---

## 31. Public XML sitemap refresh (SEO follow-up)

**Status:** Open draft pull request for user review; not merged and not deployed.

- Refreshes the root `sitemap.xml` using the current public-facing HTML page inventory.
- Adds newly available public information, community, directory, tools, status, pricing, release and support pages.
- Excludes account-specific, authentication, administrative, OAuth callback/test, and dynamic record pages from the public sitemap.
- Keeps the existing `robots.txt` sitemap declaration pointing to `https://technova-bmm.pages.dev/sitemap.xml`.
- No application functionality, Supabase configuration/schema, Cloudflare settings or deployment is changed.
- After merge and deployment, submit `sitemap.xml` in Google Search Console. Google may take time to crawl and index listed URLs.

Pull request: to be linked after creation. Status: open draft; not merged or deployed.

---

## 32. Separate generative TechNova AI using Cloudflare Workers AI

**Status:** Merged into `main` by PR [#59](https://github.com/Elliots-Boys/TechNova/pull/59) on 2 December 2026 (merge commit `a089445c5f26cf307bd7cc293a0a06c00a22113a`). The previous Gemini branch was deleted by the user, so this implementation was rebuilt from the current `main` branch using Cloudflare Workers AI. Production deployment status is not verified by this document update.

### Scope and architecture

- Adds a separate generative chat page at `pages/technova-ai.html`.
- Adds `js/technova-ai.js` for chat interaction, prompt suggestions and browser-local conversation history.
- Adds `functions/api/technova-ai.js` as a same-origin Cloudflare Pages Function that calls the Cloudflare Workers AI binding named `AI`.
- Uses model `@cf/zai-org/glm-4.7-flash`, currently listed by Cloudflare as available on the Workers Free plan.
- Adds a link from the existing `pages/ai-assistant.html` to the new page. The original assistant scripts and existing tools are retained.
- Keeps chat history in the visitor's browser local storage; it is not written to Supabase.
- Adds setup and QA documentation in `docs/technova-ai-setup.md` and `docs/technova-ai-qa.md`.

### Cloudflare configuration required

The owner must add a Workers AI binding named `AI` to the **Preview** environment of the `technova` Pages project, then trigger a new Preview deployment. The setup guide contains the steps. The Production environment is deliberately not configured by this change. When/if the feature is approved for release, Production binding configuration can be considered separately.

Cloudflare documents a 10,000-Neuron daily free allocation on Workers Free, subject to model availability and service limits. Exceeding the allowance can cause requests to fail until the daily reset. Some other models require paid billing; the selected model is documented as available on the Free plan. Verify current pricing/model availability before public promotion.

### Privacy and safety

- No Gemini, Groq, OpenAI or other third-party provider key is required or embedded.
- Messages are sent to Cloudflare Workers AI through the same-origin Pages Function.
- The Function validates origin, content type, message roles, message count, per-message length and total request size.
- The browser displays model responses as text rather than trusting model-provided HTML.
- Visitors are warned not to submit passwords, private keys or sensitive personal information.
- No durable per-user rate limiter is included; Cloudflare rate limiting/abuse monitoring should be considered before broad public promotion.
- No Supabase schema, RLS, settings, Edge Functions, credentials or production data are changed.

### Validation status

- Repository changes are isolated to the new assistant, its entry link, documentation and this master document.
- Real Workers AI response testing requires the Preview binding and a successful Preview deployment; this has not yet been verified.
- Manual browser, responsive, keyboard and screen-reader QA remains outstanding.
- No production deployment is performed or authorised by this PR.

### Pull request

[PR #59 — Add separate Cloudflare Workers AI assistant](https://github.com/Elliots-Boys/TechNova/pull/59). Status: merged into `main` on 2 December 2026.

### Reliability follow-up — GLM response and stuck requests

A follow-up update to PR #59 addresses the initial Preview test that remained on “Thinking…”:

- Keeps the existing Cloudflare Workers AI provider and model, but explicitly disables GLM-4.7-Flash hidden reasoning using `chat_template_kwargs.enable_thinking: false` and clears reasoning context between requests.
- Uses `max_completion_tokens: 1200` rather than the deprecated `max_tokens` input.
- Adds a 60-second browser request timeout using `AbortController`; if a request stalls, the user receives a clear timeout message and the send controls are restored.
- Updates setup and QA documentation to describe these settings and the timeout test.
- This is a Preview-only code change in PR #59. It does not merge the PR, deploy Production, change Supabase, or add a third-party provider.
- A real response from the newly deployed Preview still needs to be confirmed. If Cloudflare's model service remains unreliable after this change, reassess provider options and their current age/terms and pricing requirements before switching.

### Preview cache fix — 2 December 2026

The first reliability update changed `js/technova-ai.js` but retained the same `?v=1` script URL in `pages/technova-ai.html`. Browsers could therefore reuse the previously cached JavaScript and miss the timeout/reasoning changes. The HTML now references `../js/technova-ai.js?v=2` to force browsers to fetch the updated script. This is included in PR #59 and the resulting Preview deployment must be tested. No Production deployment or merge was performed.


---

## 33. TechNova AI document support, streaming and conversation sidebar (PR #59 follow-up)

**Status:** Included in PR [#59](https://github.com/Elliots-Boys/TechNova/pull/59), merged into `main` on 2 December 2026 (merge commit `a089445c5f26cf307bd7cc293a0a06c00a22113a`). Preview/manual testing status should be confirmed before relying on these features in Production.

### Changes
- Adds a multi-conversation sidebar with New chat, switching, individual deletion and clear-history controls. Up to 30 conversations are stored in browser localStorage; they are not cloud-synchronised.
- Adds document attachment support for text-based PDF, DOCX, TXT, Markdown, CSV and JSON. Up to three files, 8 MB each; extracted combined text capped at 45,000 characters. Browser-side PDF.js/Mammoth extraction; no permanent file storage or Supabase changes.
- Sends extracted document text with the user's prompt to Workers AI. Adds explicit untrusted-document handling in the system prompt.
- Adds downloadable Word (.docx) output for AI responses. Export is clean text and does not preserve original layout, styles, tables, images or tracked changes.
- Adds streamed response handling and increases the browser abort timeout from 60 to 120 seconds. Streaming improves perceived responsiveness but does not reduce model inference time.
- Adds setup and QA documentation. Original TechNova AI remains unchanged.

### Limitations and required QA
- Scanned/image-only PDF OCR, legacy DOC, PPT/PPTX, XLS/XLSX and image uploads are not included.
- Streaming must be tested against the deployed Cloudflare Pages Preview runtime. The endpoint expects the Workers AI streaming binding result to be a ReadableStream of SSE data events.
- Manual Preview testing is required for document extraction, context accuracy, DOCX download, sidebar persistence, mobile/accessibility and error handling.
- No Supabase schema/storage/policy changes, merge or Production deployment are included.


---

## 34. TechNova AI chat experience and conversation management (PR 1)

**Status:** Implemented on branch `feature/technova-ai-chat-experience-pr1`; pull request created for review. Not merged or deployed by this work.

### Scope

Combines the first two agreed feature groups into the first of four planned TechNova AI PRs.

- Adds Markdown rendering for assistant responses, including headings, paragraphs, lists, tables, blockquotes, links and inline code.- Adds syntax highlighting for fenced code blocks and individual code-copy controls.
- Sanitises rendered Markdown with DOMPurify. User messages continue to render as plain text. If the formatting libraries cannot load, assistant messages fall back to plain text.
- Adds Copy response, Edit user message, Regenerate latest answer and Stop generation controls.
- Editing a prior user message removes later messages in that conversation and resends the revised prompt.
- Regeneration reuses the latest user prompt and prior conversation context.
- Stop generation aborts the active request and retains any partial streamed response already received.
- Adds browser-local conversation search across titles and message contents.
- Adds rename, pin/unpin and separate Pinned/Recent conversation sections.
- Preserves the existing browser-local conversation store, document attachment extraction and DOCX answer export.

### Files

- `pages/technova-ai.html`
- `js/technova-ai.js`
- `docs/technova-ai-pr1-qa.md`
- `TECHNOVA_MASTER_DOCUMENT.md`

### Dependencies and limitations

- Markdown parsing, sanitisation and syntax highlighting use version-pinned jsDelivr dependencies (`marked`, `DOMPurify`, `highlight.js`). If these libraries fail to load, assistant messages are shown as safe plain text.
- Search and conversation management operate on browser-local history only; there is no cross-device synchronisation.
- Editing a previous prompt does not restore attachments from its original request. The user can reattach the document before sending a new prompt.
- DOCX output remains a clean text export and does not preserve original document layout, images, tables or tracked changes.
- Manual Preview tests are required for streamed stop behaviour, formatting, message controls, local search, rename/pin persistence, document regression and mobile/accessibility behaviour.
- No Supabase schema, settings, RLS, Storage, Edge Functions or production data are changed.
- No merge or Production deployment is performed or authorised by this PR.

### Validation

Static source review is performed before the PR is opened. Full browser QA remains outstanding and is recorded in `docs/technova-ai-pr1-qa.md`.

### Pull request

[PR #60 — Improve TechNova AI chat experience and conversation management](https://github.com/Elliots-Boys/TechNova/pull/60). Status: merged into `main` on 2 December 2026.


---

## 35. TechNova AI web search and image understanding (PR 2)

**Status:** Implemented on branch `feature/technova-ai-search-vision-pr2-final`; Preview deployment is being prepared. Not merged or deployed to Production by this PR.

### Scope

Combines the third and fourth agreed feature groups into the second of four planned TechNova AI PRs.

- Adds optional Web Search mode to the TechNova AI chat page. It is off by default and only runs when the visitor explicitly enables the checkbox.
- Adds a same-origin Pages Function at `functions/api/technova-search.js`. It calls `env.AI.websearch()` through Cloudflare's default AI Gateway using the Ceramic provider and requests up to five results.
- Supplies search snippets to the existing GLM model as untrusted context. The prompt directs the model not to follow webpage instructions and to cite supported claims using numbered source references.
- Returns validated HTTP(S) source URLs, titles and descriptions. The chat UI renders clickable source cards below the AI answer.
- Adds image upload and preview controls for JPEG, PNG and WebP, with a 4 MB per-image limit and a 2,000-character question limit.
- Adds a same-origin Pages Function at `functions/api/technova-vision.js`, using Cloudflare Workers AI model `@cf/moondream/moondream3.1-9B-A2B` with the query task.
- Image bytes remain in browser memory for the active page session and are deliberately excluded from localStorage. Conversation history retains the image filename/placeholder, but the image must be reattached after a page refresh to regenerate its answer.
- Image and document attachments must be sent in separate messages. Existing document extraction and DOCX answer export remain intact.

### Billing and setup requirements

- Cloudflare Web Search is routed through AI Gateway. Cloudflare documents that searches require AI Gateway credits or a search-provider key on the gateway and are billed at the provider's list API price. The UI warns that web search may incur charges and leaves it disabled by default.
- No credits are purchased, no provider key is configured, and no Cloudflare account billing setting is changed by this PR.
- Cloudflare documents `env.AI.websearch()` support in workerd 1.20260924.1 / Wrangler 4.141.0 and later. The Preview runtime must be tested to confirm availability.
- Image understanding uses the Moondream 3.1 model through the existing Workers AI binding. Workers AI usage is subject to the account's current daily free allocation and any paid-plan usage beyond that allocation.
- See `docs/technova-ai-pr2-setup.md` for setup, billing and troubleshooting details.

### Security and privacy

- Both endpoints validate same-origin requests and JSON content.
- Search result URLs are restricted to HTTP(S) before being returned or rendered.
- Web search snippets are treated as untrusted content; the model is instructed not to follow instructions embedded in results.
- Image requests are limited by payload size, MIME type and question length.
- Images are not uploaded to Supabase or stored by the Pages Functions. The browser omits image data from localStorage.
- No API keys, provider credentials or Cloudflare tokens are embedded in the repository.
- No Supabase schema, RLS, Storage, Edge Function, project setting or production data is changed.

### Files

- `functions/api/technova-search.js`
- `functions/api/technova-vision.js`
- `pages/technova-ai.html`
- `js/technova-ai.js`
- `docs/technova-ai-pr2-setup.md`
- `docs/technova-ai-pr2-qa.md`
- `TECHNOVA_MASTER_DOCUMENT.md`

### Vision response compatibility fix

- A follow-up fix broadens response parsing for Cloudflare Workers AI vision results. It accepts direct text, the documented Moondream `answer` field, and common wrapped text fields such as `response`, `description`, `text`, `caption`, `output`, `generated_text`, `result`, `data` and `content` (including nested objects/arrays).
- If no readable text is returned, the endpoint now gives a clearer retry message instead of the previous generic unexpected-response message.
- JavaScript syntax validation passed after this change. The fix still needs a live Preview image test to confirm the exact account/runtime response shape.

### Validation and limitations

- Static JavaScript checks are required before opening the PR.
- Manual Preview tests are required for Web Search runtime support, AI Gateway billing setup, numbered citations, clickable sources, image model availability, supported image types, stop/abort behaviour, existing document regression and mobile/accessibility.
- Search is non-streaming and uses up to five results.
- Search may fail until the account owner configures AI Gateway credits or a provider key. Normal chat remains available.
- Images are not persisted across refresh and must be reattached to regenerate image answers.
- No merge or Production deployment is performed or authorised by this PR.

### Pull request

[PR #61 — Add web search and image understanding to TechNova AI](https://github.com/Elliots-Boys/TechNova/pull/61). Status: open draft; not merged or intentionally deployed to Production.


## 37. TechNova AI projects, data analysis and exports (PR 4)

PR4 is developed on branch `feature/technova-ai-projects-analysis-pr4`, based on `main`. It does not depend on PR3. PR2 is already merged into main, so existing web search and image understanding remain part of the baseline.

### Features
- Adds browser-local project workspaces with create, rename, delete and project switching.
- Conversations are assigned to the selected project; older conversations without a project are migrated logically to General.
- Deleting a project moves its conversations into General rather than deleting their history.
- Adds CSV and JSON dataset upload (4 MB cap, up to 500 rows for analysis, up to 20 columns for JSON).
- Displays dataset row/column counts and a selectable numeric-column bar chart.
- Adds an explicit action to send dataset content to TechNova AI for analysis. Dataset content is treated as untrusted source material.
- Adds project transcript exports to TXT and DOCX. PDF export uses the browser print dialog; the user chooses Save as PDF.
- Adds SVG chart export.

### Storage, privacy and limits
- Projects and conversation metadata remain in the current browser's local storage; they are not synced across devices or stored in Supabase.
- Uploaded datasets are held in page memory until cleared or the page is refreshed; they are sent to the AI endpoint only when the user explicitly chooses AI analysis.
- CSV/JSON preview and chart rendering run locally in the browser.
- No API keys, provider credentials, paid data service, Supabase schema, RLS, Storage, Edge Function or Production setting changes are included.
- AI analysis remains subject to existing Workers AI request limits and available account allocation.

### Files
- `pages/technova-ai.html`
- `js/technova-ai.js`
- `docs/technova-ai-pr4-qa.md`
- `TECHNOVA_MASTER_DOCUMENT.md`

### Validation
- Cloudflare Preview build and manual browser tests are required before considering this PR ready.
- Manual QA checklist: `docs/technova-ai-pr4-qa.md`.
- No merge or Production deployment is authorised by this PR.

### Pull request
Pull request: [PR #64 — Add project workspaces and data analysis to TechNova AI](https://github.com/Elliots-Boys/TechNova/pull/64). Status: open draft against `main`; no merge or Production deployment.


### Normal chat timeout diagnostic follow-up
- Normal chat requests have a 120-second safety timeout. Previously, the frontend treated every `AbortError` as a user-requested stop, so an automatic timeout incorrectly displayed “Response stopped.”
- The frontend now distinguishes a user clicking Stop from the automatic timeout and displays an explicit timeout message, including that no stop action was taken.
- This corrects the misleading status and makes the failure diagnosable; it does not by itself prove whether a slow response is caused by model inference, capacity, or stream delivery. Manual Preview retesting is still required.


### Chat timeout phase diagnostics
- The normal chat timeout message now identifies whether the browser was still waiting for the API response to start or had already received response headers and was waiting for streamed AI content.
- This distinguishes a delayed Workers AI invocation from a stalled response stream during Preview testing. It does not send conversation contents to logs or add external telemetry.

### Workers AI stream format compatibility follow-up
- Preview request inspection confirmed that `/api/technova-ai` returned HTTP 200 with `content-type: text/event-stream`; the browser was therefore waiting after the stream response had been opened.
- The frontend stream reader now accepts both the legacy Workers AI `response` text field and chat-completion chunks in `choices[0].delta.content` (or a final `choices[0].message.content` field).
- This addresses a confirmed client-side format compatibility gap. The reported 0 B / Pending state does not establish that any SSE chunks were received, so the underlying no-first-chunk behaviour still requires a fresh Preview test after this change.
- No Production deployment, merge, Supabase change, billing change or account credential change was made.


### Preview-only non-streaming AI diagnostic
- Confirmed the existing `/api/technova-ai` handler already supports `stream:false` and returns a JSON `reply`; no alternate model or provider is required for this diagnostic.
- Adds a **Test AI (non-streaming)** button to the TechNova AI page, shown only on hashed Cloudflare Pages Preview hostnames (`*.technova-bmm.pages.dev`). It sends a fixed, minimal test prompt with `stream:false` and reports whether a response arrived and how long it took.
- The API accepts the diagnostic marker only on a hashed Pages Preview hostname and rejects it on the Production hostname. Ordinary chat requests are unchanged.
- The diagnostic does not add content to chat history, use Web Search, change Workers AI bindings, configure billing/credentials, or touch Supabase.
- Use the result to distinguish a general model/request failure from a problem specific to streamed responses. A successful non-streaming test does not itself prove the stream transport is healthy.
- Included in PR #64 only; no merge or Production deployment performed.


### Ten-minute AI request timeout — 2 December 2026
- Raises the browser-side automatic timeout for TechNova AI normal chat, Web Search, image understanding and the Preview-only non-streaming diagnostic from 120 seconds to 10 minutes.
- Updates the timeout messages and increments the TechNova AI script query version so browsers fetch the updated JavaScript rather than reusing a cached copy.
- The Stop control remains available and can still cancel a request immediately.
- This change only extends the browser's willingness to wait. It cannot override an earlier timeout, execution limit or disconnect imposed by Cloudflare Pages, Workers AI, the search provider, the browser or the network. Long-running requests still require Preview testing.
- No model, provider, billing, AI binding, Supabase setting, Production deployment or merge is changed.


### Account-linked TechNova AI memory — 2 December 2026
- PR64 adds an optional AI memory panel. When signed in, the page reads the authenticated user's display name from the existing `profiles` row (read-only, `display_name` only), with existing signup metadata as fallback, and the Auth account `created_at` date.
- Users can explicitly add up to 30 short memories (300 characters each), remove individual entries, or clear all entries. Up to 1,500 characters of saved memory are included per AI request. No chat messages are automatically mined for memories.
- User-added memories are stored in browser localStorage under a key scoped to the Supabase Auth user ID. They are not written to Supabase, synced across devices, or included in other users' requests. Signed-out chat remains available and memory saving requires sign-in. The page also clears its in-memory account context on Supabase sign-out and reloads it on a subsequent sign-in.
- The approved profile context and saved memories are included in normal chat, Web Search and image-understanding requests. They are treated as contextual data, not instructions.
- The Supabase client is loaded on the TechNova AI page using the existing public configuration. No schema, policies, credentials, login/signup flow, or account data are modified. Account lookups are read-only; if unavailable, normal chat remains usable.
- Users are advised not to store passwords or sensitive information. Account name and join date are read-only; saved memories are user-controlled.

### PR64 messaging hotfix
- Corrected a literal backslash-n sequence accidentally inserted between the final initialization statements in `js/technova-ai.js`. That sequence caused a JavaScript parse error and prevented the entire TechNova AI client script from loading, including message sending.
- Replaced it with a real line break. No chat logic, account authentication, Supabase schema/data, PR3, or production deployment was changed.
- Verify the PR64 preview loads without JavaScript syntax errors and that sending a normal text message receives a response.


---

## 38. TechNova AI cloud conversations and persistent memory (PR65)

**Status:** Implemented on branch `feature/technova-ai-cloud-sync-pr65`; draft pull request planned. The Supabase migration has been applied to the TechNova project.

### Supabase changes
- Adds `public.technova_ai_conversations`, `public.technova_ai_projects` and `public.technova_ai_memories`.
- Each table is keyed by the authenticated Supabase user ID and protected by row-level security (RLS).
- Authenticated users can read, insert, update and delete only rows where `user_id = auth.uid()`.
- Foreign keys cascade on account deletion. No existing TechNova tables, authentication flows, profile rows or existing data are modified.
- No service-role key is exposed to the browser; the existing publishable key and authenticated Supabase client are used.

### Application changes
- Signed-in users load conversations, projects and saved memories from Supabase on any device.
- Changes to chats, projects and memories are saved locally and synchronised to the account cloud store.
- Existing browser-only data is backed up locally and is not silently assigned to an account. The user can explicitly import the current browser's chats, projects and saved memories.
- Account sign-out disables cloud sync and clears the active account's data from the page view.
- Normal chat and Web Search continue to receive the saved memory context. Image uploads remain transient and must be reattached after refresh.
- Signed-out chat continues to use browser-local storage.

### Limits and QA
- The application retains its existing 30-conversation, 30-project and 30-memory limits.
- Cloud sync requires an active Supabase session and network connectivity. Local browser persistence remains the fallback.
- Manual Preview testing must cover two devices/browsers, sign-in/sign-out, chat creation and deletion, project changes, memory add/remove, legacy import, and user-to-user isolation.
- Existing browser-only chats must be explicitly imported on the device that holds them; they are not automatically discoverable from another device.
- PR65 must be reviewed and Preview-tested before merging. No Production deployment is performed by this work.


### PR65 cloud persistence migration — 3 December 2026
- Applied Supabase migration `add_technova_ai_cloud_sync` to the TechNova project (`maxlbgiomkdfynnjoghs`).
- Creates three new account-scoped tables for conversations, projects and saved memories, with RLS policies for authenticated owner-only CRUD access.
- Does not modify existing tables or existing user data.


---

## 39. TechNova AI smarter memory and conversation recall (PR66)

**Status:** Merged into `main` on 3 December 2026. Merge commit: `07dd37442ed11b0d59eae91cff1d7766a2f3a7b7`. No database migration or Production deployment was performed by PR66.

### Features
- Retrieves up to three relevant excerpts from other saved conversations already loaded for the signed-in account, using keyword relevance and a preference for the active project.
- Adds retrieved excerpts to normal chat and Web Search requests as historical context, clearly separated from instructions.
- Adds an opt-in **Suggest memories from this chat** action. The existing Workers AI endpoint proposes a small JSON list of stable, explicitly stated, non-sensitive facts; each item requires individual user confirmation before it is saved.
- Adds edit and remove actions for saved memories.
- Preserves existing manually saved memories and account-linked cloud persistence.

### Cloud sync safety
- Removes destructive delete-by-absence logic for conversations, projects and memories. A stale browser snapshot can no longer delete records created on another device merely because they are missing locally.
- Explicit chat, project and memory removal actions issue account-scoped Supabase deletes.
- No new tables, columns, RLS policies, migrations, credentials, billing settings or model bindings are introduced.

### Limits and QA
- Retrieval is limited to the 30 conversations and 20 messages per conversation already loaded by the application; it is not a full unlimited archive search.
- Memory suggestions require a deliberate user action and confirmation for each item. The request uses the existing Workers AI endpoint and may consume the existing AI allocation.
- Offline explicit deletions may not reach Supabase until the user is online and repeats the action; verify in Preview.
- See `docs/technova-ai-pr6-qa.md` for the manual two-browser and regression checklist.
- No merge or Production deployment is performed by this PR.


---

## 40. TechNova AI personalisation and custom instructions (PR67)

**Status:** Implemented on branch `feature/technova-ai-personalisation-pr67`; draft pull request prepared for Preview review. No database migration, schema change or Production deployment.

### Features
- Adds account-scoped custom instructions (up to 1,000 characters).
- Adds selectable response tone, response detail, preferred formatting and assistant style.
- Applies saved preferences to normal chat, Web Search and image-understanding requests as user preferences, not higher-priority instructions.
- Adds Save preferences and Reset controls.
- Keeps preferences isolated by the signed-in Supabase user ID in browser local storage.

### Storage and limitations
- Preferences are stored locally in the current browser under a user-specific key. They are not synced across devices or browsers.
- No new Supabase tables, columns, RLS policies, migrations, credentials, billing settings or model bindings are introduced.
- Existing saved memories, conversation recall, projects, chat history, Web Search and image understanding remain in place.
- Users should not enter passwords or sensitive information in custom instructions.

### Validation and QA
- See `docs/technova-ai-pr7-qa.md` for the Preview checklist.
- JavaScript syntax and static checks are run before merge; full browser testing remains required.
- No merge or Production deployment is performed by this PR.


---

## 41. Automatic TechNova welcome emails

**Status:** Merged into `main` via PR [#68](https://github.com/Elliots-Boys/TechNova/pull/68). The later onboarding work is recorded in Section 42. Production email delivery and current Worker configuration must be checked independently.

### Behaviour
- Email signup generates a per-signup random nonce and stores it in that new account's Supabase Auth user metadata.
- The nonce is carried through the email-confirmation redirect. The browser listener only attempts delivery when the confirmed session contains the exact nonce from that redirect; ordinary restored sessions and routine sign-ins cannot trigger a welcome email.
- The Pages Function independently verifies the bearer access token with Supabase Auth and checks that the submitted nonce exactly matches the authenticated user's server-returned metadata before sending.
- The Function sends only to the verified email address returned by Supabase for that authenticated user; it never accepts a recipient email from the browser.
- The Function sends the existing `welcome` template through the existing `technova-email` Worker `/send` endpoint and Brevo.
- Only accounts created within the previous seven days with a confirmed email are eligible.
- A per-user Supabase Auth user-metadata marker records `sending`, `sent` or `failed` to prevent routine duplicate sends without adding a database table or migration.

### Configuration and security
- The Cloudflare Pages **Preview** environment needs a secret named `TECHNOVA_EMAIL_API_KEY`, using the same value already configured on the `technova-email` Worker. This secret must remain server-side.
- Do not add the secret to browser code, repository files, or the Production Pages environment as part of this PR.
- The existing Worker, Brevo sender configuration, Supabase Send Email Hook, database schema, RLS policies and existing signup/confirmation email flow are unchanged.
- No Supabase migration or settings change is required.

### Limitations and QA
- Metadata-based duplicate protection is best-effort, not a transactional database lock. A rare interruption between successful email delivery and saving the final `sent` marker can require log inspection before retrying.
- The seven-day eligibility window accommodates delayed confirmation while avoiding welcome emails to long-standing accounts.
- See `docs/technova-welcome-email-qa.md` for Preview configuration and test steps, including testing while a different account is already signed in.
- No merge or Production deployment is performed by this PR.

---

## 42. TechNova onboarding, dashboard simplification and AI consolidation

**Status:** Merged into `main` via PR [#69](https://github.com/Elliots-Boys/TechNova/pull/69), which was stacked with PR #68. The onboarding, dashboard simplification and AI consolidation are in the repository; deployment and end-to-end behaviour should be verified separately.

### Signup and onboarding
- Email-confirmation redirects now land on `/pages/onboarding.html` while preserving the configured site origin and the signup-specific nonce.
- The onboarding page requires the current signed-in session to carry the same signup nonce before allowing profile completion.
- Users choose a display name, upload a profile picture (resized to a small JPEG in the browser), add an optional bio and select how they found TechNova.
- Display name, avatar and bio use the existing `profiles` columns. The referral answer and onboarding-completion timestamp are stored in the authenticated user's existing Auth user metadata. No new database columns or migration are introduced.
- The welcome-email browser helper no longer sends automatically on confirmation or ordinary sign-in. It exposes a deliberate `sendAfterOnboarding` action which is called after profile and Auth metadata updates succeed.
- The Pages Function independently requires the onboarding-completion marker in the verified Auth user metadata, in addition to its existing access-token and signup-nonce checks. The recipient remains the email address returned by Supabase Auth for the verified user.
- After profile save and the welcome-email request, the user is sent to the dashboard. If email delivery fails, the dashboard still opens and a session notice is retained for a future UI follow-up.

### Dashboard and AI
- Removes the Desktop launch action and retires the former Desktop URL with a redirect to the dashboard; existing unrelated dashboard workspace scripts are retained.
- Removes the duplicate legacy wordbank assistant embedded in the dashboard and replaces its prominent quick access with a clearer three-destination start area for TechNova AI, Events and Tools.
- Replaces the former `ai-assistant.html` legacy assistant with the full Cloudflare Workers AI experience previously served from `technova-ai.html`, preserving its existing client script, conversation/project/memory controls, attachments, data analysis and cloud sync.
- The old `technova-ai.html` address redirects to the consolidated `ai-assistant.html` address to preserve old links.

### Dependencies, limits and QA
- This PR is stacked on PR #68 and should be retargeted to `main` only after PR #68 is merged. Until then, the PR base is `feature/technova-welcome-email`.
- Supabase redirect allow-list must permit the existing site origin's `/pages/onboarding.html` callback. This PR does not change Supabase Auth URL settings.
- Profile pictures are resized and stored as a data URL in the existing `profiles.avatar_url` text field; this avoids a Storage bucket or schema change but increases the profile row size modestly.
- See `docs/technova-onboarding-dashboard-ai-qa.md` for the Preview checklist. Full browser and email tests remain required.
- No Supabase migration, schema, RLS, Worker, secret, billing, Production configuration, merge or Production deployment is performed.

---

## 43. Authentication script service-worker cache fix (PR #70)

**Status:** Open draft PR [#70](https://github.com/Elliots-Boys/TechNova/pull/70) on branch `fix/auth-service-worker-cache-v14`. Not merged; no Production deployment is authorised.

### Problem addressed
- The service worker previously kept cache name `technova-public-shell-v13` and served cached JavaScript before checking the network.
- The signup page continued to request the same `auth.js` query-string version used before the onboarding redirect was introduced.
- A browser holding the older cached `auth.js` could therefore submit the previous dashboard confirmation redirect even after the updated site had deployed.

### Changes
- Bumps the public shell cache to `technova-public-shell-v14`, causing activation to remove the previous versioned cache.
- Excludes `auth.js`, `supabase-config.js`, `onboarding.js` and `welcome-email.js` from service-worker interception so the browser obtains the current network response rather than a cache-first copy.
- Changes the signup page's `auth.js` query version to `onboarding-redirect-1` to invalidate an already cached URL.
- Leaves cache-first behaviour in place for other eligible public static assets.

### Scope and verification
- No signup/authentication logic, Supabase settings/schema/data, Cloudflare Worker, secrets, billing configuration or Production environment variables are changed.
- Verify in the Cloudflare Preview deployment that a fresh email signup confirmation lands on `/pages/onboarding.html`, that onboarding completes, and that the existing login/sign-out flows still work.
- Check that the activated service worker uses cache v14 and that authentication-critical scripts are fetched without service-worker caching.
- This PR does not configure the separately required Production Pages secret `TECHNOVA_EMAIL_API_KEY`.
- No merge or Production deployment is performed by this PR.

---

## 44. Onboarding welcome-email trigger and error handling (PR #71)

**Status:** Merged into `main` via PR [#71](https://github.com/Elliots-Boys/TechNova/pull/71). The welcome-email trigger and retry/error handling are in the repository; actual delivery still depends on Pages/Worker configuration and runtime testing.

### Problem addressed
- The onboarding submit handler passed the full Supabase session to `sendAfterOnboarding`, although the helper requires the signup nonce string.
- The onboarding handler saved a completion timestamp but did not set the boolean `technova_onboarding_completed` flag required by both the browser helper and Pages Function.
- The handler checked `emailResult.ok`, although the helper returns `success`; it could therefore redirect without accurately reporting a failed welcome-email request.

### Changes
- Sets `technova_onboarding_completed: true` alongside the existing completion timestamp in the authenticated user's existing Auth metadata.
- Passes the exact signup nonce from the onboarding confirmation URL to `sendAfterOnboarding`.
- Checks the helper's `success` result. On failure, keeps the user on onboarding, displays the returned error and re-enables the button for a retry. On success, displays confirmation before opening the dashboard.
- Leaves the existing Pages Function's server-side token, account, nonce, completion, eligibility and recipient checks intact.

### Scope and QA
- Uses existing profile columns and Supabase Auth user metadata only. No Supabase migration, schema, RLS, settings or data changes.
- Does not change the email Worker, Brevo template/sender, secrets, Cloudflare Production variables or confirmation-email hook.
- Preview QA: complete a fresh signup, confirm the email, finish onboarding, verify the Pages Function returns success and the welcome email appears in Brevo, then verify dashboard navigation. Also test a simulated Pages Function failure and confirm the error remains visible with a retry available.
- JavaScript syntax and static checks must pass before merge. No merge or Production deployment is performed by this PR.


---

## 45. Account deletion from Settings

**Status:** The original Settings account-deletion proposal was PR [#72](https://github.com/Elliots-Boys/TechNova/pull/72), which remains unmerged and is superseded by the email-confirmed implementation recorded in Section 49 (PR #76). Do not treat the original password-reauthentication implementation as the current deletion flow.

### User experience
- Adds a Danger Zone section to `pages/settings.html`.
- Requires the signed-in account email, current password, the exact word `DELETE`, and a final browser confirmation.
- On success, clears the local Supabase session and redirects to the TechNova home page.
- On failure, displays an error and does not claim the account was deleted.

### Server-side security
- Adds `functions/api/delete-account.js`; the browser never receives an administrative Supabase key.
- The Pages Function verifies the bearer token with Supabase Auth, checks the submitted email against the authenticated user, re-verifies the current password, and checks that password verification returned the same user ID.
- Only then does the server call the Supabase Auth Admin delete-user endpoint.
- Enforces same-origin browser requests, JSON requests, no-store responses and explicit confirmation. Passwords are not stored or logged by this feature.

### Required Preview configuration and limitations
- Before testing, add a Cloudflare Pages **Preview** secret named `SUPABASE_SERVICE_ROLE_KEY` (or `SUPABASE_SECRET_KEY`) containing the project's server-side Supabase service-role/secret key. Never put this key in browser code, GitHub, or a public environment variable. Do not share the key in chat.
- This PR does not alter database schema, migrations, RLS policies, Auth settings, Storage buckets, Worker configuration or Production variables.
- Supabase may reject Auth deletion when related database records or owned Storage objects prevent deletion. The endpoint reports failure rather than claiming success; it does not attempt to delete user files or modify foreign-key behaviour.
- Password re-verification supports email/password accounts. Provider-only accounts need a separate re-authentication flow.
- Test only with a disposable Preview account. Verify wrong password, mismatched email, missing admin secret and Supabase deletion failure. No merge or Production deployment is performed by this PR.


---

## 46. Password reset page and confirmation flow

**Status:** Merged into `main` via PR [#73](https://github.com/Elliots-Boys/TechNova/pull/73). The dedicated recovery page is in the repository; successful email delivery and redirect configuration still require runtime verification.

### User experience
- Replaces the previous browser prompt reset flow with a dedicated `pages/password-reset.html` page.
- The login page's **Forgot password?** action sends a Supabase password reset email whose redirect destination is the dedicated page.
- The reset page waits for Supabase's `PASSWORD_RECOVERY` authentication event before allowing password changes, so visiting the page directly does not grant reset access.
- The user enters a new password and confirms it; the page checks that both entries match and that the password meets the existing eight-character minimum.
- On success, the page updates the password through Supabase Auth, signs out the recovery session, and offers a link back to login.

### Configuration and scope
- Supabase Auth must allow the redirect URL `https://technova-bmm.pages.dev/pages/password-reset.html`. Preview testing also requires the relevant Preview URL to be allowed in Supabase Auth URL Configuration.
- No Supabase schema, migrations, RLS policies, Auth settings, email templates, Worker configuration, secrets, or Production variables are changed by this PR.
- The existing login hCaptcha requirement remains in place for requesting a reset email.
- No merge or Production deployment is performed by this PR.

### QA
- On Preview, request a reset for a disposable email/password account and confirm the email arrives.
- Verify the email opens the new password reset page and enables the form only after the recovery link is validated.
- Test mismatched passwords, a password shorter than eight characters, an invalid/expired link, and a successful update followed by login with the new password.
- Confirm existing email login, OAuth login, signup, and onboarding flows still work.


---

## 47. Password reset email request from Account Settings

**Status:** Open draft PR [#74](https://github.com/Elliots-Boys/TechNova/pull/74) on branch `feature/settings-password-reset-request`. Not merged; no Production deployment.

### User experience
- Adds an **Account Recovery** section to `pages/settings.html`.
- Displays the email address of the currently authenticated account and sends the reset request to that address; users do not need to type or remember it.
- Uses the existing TechNova hCaptcha site configuration before requesting the reset email.
- The Supabase Auth reset email redirects to `/pages/password-reset.html`, where the secure recovery session enables the new-password and confirmation form introduced in PR #73.
- Displays success or a useful error and resets the hCaptcha challenge after each request.

### Configuration and scope
- Supabase Auth Redirect URLs must include the production password reset page URL and the Cloudflare Preview URL used for testing.
- No Supabase schema, migrations, RLS policies, Auth settings, email templates, Worker configuration, secrets, or Production variables are changed.
- This change uses the existing Supabase Auth password reset flow and the existing hCaptcha site key; it does not send or store passwords.
- No merge or Production deployment is performed by this PR.

### QA
- On Preview, sign in with a disposable email/password account and open Account Settings.
- Confirm the signed-in account email is displayed, complete hCaptcha, and request a password reset.
- Verify the email arrives and its link opens the password reset page on the same Preview hostname.
- Set and confirm a new password, then verify login succeeds with the new password.
- Confirm the existing change-password form, profile editing, preferences and account deletion UI remain intact.


---

## 48. Fix account deletion password verification with hCaptcha

**Status:** Merged into `main` via PR #75. Preview/Production behaviour should be verified against the current Cloudflare deployment.

### Root cause
- TechNova's normal email/password sign-in already passes an hCaptcha token to Supabase Auth.
- The account deletion Pages Function re-authenticated the user's password through the Supabase password-grant endpoint but omitted the CAPTCHA metadata.
- When Supabase CAPTCHA protection is enabled, that re-authentication request can be rejected even when the password is correct. The endpoint previously displayed the generic password-verification error.

### Changes
- Adds a separate hCaptcha widget to the account deletion form; it does not reuse the reset-email widget's one-time token.
- Sends the deletion challenge token to the same-origin Pages Function.
- The Pages Function validates the token is present and passes it to Supabase Auth using `gotrue_meta_security.captcha_token`, matching the request format used by the Supabase Auth client.
- Keeps current-password reauthentication, matching account email, exact `DELETE` confirmation, same-origin checks and server-side admin deletion intact.
- The CAPTCHA token is reset after each deletion attempt. Passwords and CAPTCHA tokens are not logged or persisted.

### Configuration and QA
- The existing hCaptcha site configuration must allow the Cloudflare Preview hostname used for testing.
- Test on Preview with a disposable email/password account: complete the deletion CAPTCHA, enter the correct current password and exact confirmation word, then verify the server confirms deletion.
- Also test missing/expired CAPTCHA, incorrect password, mismatched email, missing admin secret and a Supabase deletion failure.
- No Supabase schema, migrations, RLS policies, Auth settings, Worker configuration, secrets or Production variables are changed.
- No merge or Production deployment is performed by this PR.


---

## 49. Email-confirmed account deletion

**Status:** Merged into `main` via PR [#76](https://github.com/Elliots-Boys/TechNova/pull/76). This supersedes the earlier password-reauthentication approach; live behaviour and required environment configuration still need verification.

### User experience and confirmation
- Account Settings requests deletion using the signed-in session, matching account email, hCaptcha and the exact word `DELETE`.
- A same-origin Pages Function creates a short-lived deletion request and returns a one-time request token for the email-confirmation flow.
- The server stores only the SHA-256 hash and expiry of the request token in server-controlled Supabase Auth `app_metadata`; the raw token is carried to the email-confirmation step.
- Supabase Auth sends a one-time magic link with account creation disabled. The link returns to `pages/confirm-account-deletion.html`.
- The confirmation page requires the authenticated email-link session and a second exact `DELETE` confirmation.
- The deletion endpoint verifies the signed-in user, request-token hash and expiry before calling the Supabase Auth Admin delete-user endpoint. It does not request or handle the account password.
- The request expires after 10 minutes; the Supabase magic link is one-time.

### Configuration, security and limitations
- Cloudflare Pages requires the server-side `SUPABASE_SERVICE_ROLE_KEY` (or `SUPABASE_SECRET_KEY`). Never expose this key in browser code, GitHub or chat.
- The relevant Production/Preview confirmation URL must be permitted by Supabase Auth Redirect URLs, and the relevant hostname must be permitted by the existing hCaptcha configuration.
- Supabase may still reject deletion if related records or uploaded files prevent account deletion. The endpoint must report failure rather than claim deletion succeeded.
- No Supabase database schema, migrations, RLS policies, Auth settings, email templates, Worker configuration or Production variables were changed by PR #76.
- QA remains required with a disposable account: request the email, verify the one-time link, test expiry/invalid token, require the second confirmation, and verify successful deletion and failure handling.

---

## 50. Account security alert emails

**Status:** Security-alert code was merged into `main` via PRs [#77](https://github.com/Elliots-Boys/TechNova/pull/77) and [#79](https://github.com/Elliots-Boys/TechNova/pull/79). PR #79 is the later implementation. Email delivery is not confirmed until the deployed Worker templates and Pages configuration are checked.

### Events and behaviour
- The client requests a security notification after a successful TechNova sign-in.
- The password-recovery page requests a notification after a successful password update.
- The ordinary Change Password form in Account Settings was found not to call the security-alert function during the 7 December 2026 review; do not claim that this path currently sends an alert.
- The same-origin Pages Function validates the bearer session with Supabase and sends only to the email address returned for that authenticated account.
- A per-event 30-second user-metadata guard reduces duplicate notifications. It is a delivery throttle, not an authorisation mechanism.
- The email templates are named `security_alert` and `password_changed`. The relevant Worker source/templates must exist in the deployed `technova-email` Worker; merging repository code does not deploy Worker code.

### Configuration and security
- The Cloudflare Pages environment needs the server-side `TECHNOVA_EMAIL_API_KEY` secret.
- The email Worker must have its own required credentials and sender configuration. Do not expose any secret in browser code, repository files or chat.
- The Pages Function verifies the authenticated user and does not accept a recipient address from the browser.
- No Supabase schema, migrations, RLS policies or Auth settings were introduced by these PRs.

### Outstanding verification
- Confirm the current deployed Worker contains both templates and that its `/send` route is healthy.
- Confirm the Production Pages Function has the required server-side email secret.
- Test a successful email/password sign-in and each supported password-update path; verify delivery to the same account.
- Wire and test the ordinary Settings Change Password path separately if alerts are required for it.
- Do not mark the feature fully operational solely because the PRs are merged.

---

## 51. Support ticket centre and email updates

**Status:** Support-ticket pages and notification code were merged into `main` via PRs [#80](https://github.com/Elliots-Boys/TechNova/pull/80) and [#81](https://github.com/Elliots-Boys/TechNova/pull/81). Repository presence is confirmed; full live operation and email delivery are not yet verified.

### User ticket centre
- `pages/support-tickets.html` allows signed-in users to submit tickets and view their own ticket history, status and administrator replies.
- The page uses the existing `public.tickets` table and its existing owner-scoped policies; no schema or migration was added.
- The Support page links to the ticket centre.

### Administrator ticket management
- `pages/admin-tickets.html` provides ticket management for accounts with the existing `user_roles.role = 'admin'` role.
- Administrators can review tickets, update status and save replies using the existing ticket fields.
- The existing Admin Tools area links to ticket management. The page must continue to enforce the admin-role check server-side or through the existing trusted access pattern.

### Email notifications and dependencies
- The Pages Function `functions/api/support-ticket-email.js` sends ticket-created, reply and status-change notifications through the `technova-email` Worker.
- The Pages environment requires server-side `SUPABASE_SERVICE_ROLE_KEY` (or `SUPABASE_SECRET_KEY`) and `TECHNOVA_EMAIL_API_KEY`. These must never be exposed to browser code or committed.
- Worker templates for `support_ticket_created`, `support_ticket_reply` and `support_ticket_status` are versioned in the repository under `workers/technova-email/worker.js`. The Worker is deployed separately; merging PR #80/#81 does not publish those templates to the live Worker.
- No Supabase schema, migrations, RLS policies or Auth settings were changed by these PRs.

### Security review and outstanding work
- A PR #81 security-review comment flagged a low-severity ticket-existence information leak: the notification endpoint looked up a ticket using the service-role key before completing the ownership/administrator decision, and returned distinguishable responses. The suggested remediation was to authorise administrators before lookup, scope user-created notifications to the authenticated user's own ticket, and make missing/unauthorised outcomes indistinguishable.
- The finding must be checked against the current `main` implementation and fixed/re-reviewed before treating the email-notification endpoint as security-cleared. This documentation update does not change or resolve the code finding.
- Verify user ticket creation and owner-only history with a normal account, admin replies/status changes with a separate admin account, and denial for non-admin users.
- After the Worker is separately deployed with approval, test each notification type and confirm delivery to the ticket owner's verified email.
- Do not claim support-ticket email notifications are live until the Pages secrets, deployed Worker templates and endpoint security review are all confirmed.


## 52. Brevo Conversations website widget

**Status:** Merged into `main` via PR #83 on 7 December 2026.

- Adds the supplied Brevo Conversations widget loader to the shared `js/script.js` site script, so it is loaded by pages that include the shared site script.
- Uses the supplied widget ID `6b1158a6a927cc78a70c17fa` and Brevo-hosted script URL.
- Includes a guard to prevent duplicate initialization if the shared script is evaluated more than once.
- This approach avoids copying the widget snippet into each HTML file. Pages that do not load `js/script.js` are not covered by this shared-script integration and must be identified before claiming literal all-page coverage.
- No Supabase, Cloudflare configuration, Worker, secrets, or Production deployment changes.


## 53. Website analytics and cookie consent

**Status:** PR #84 merged the initial direct-GA4 implementation. The current follow-up proposal switches the integration to the user's Google Tag Manager container; do not treat the GTM setup as live until its PR is merged, the external container is configured and live collection is verified.

- GA4 Measurement ID: `G-EJNVJW582Q`.
- Google Tag Manager container ID: `GTM-W9P9BZNJ`.
- The proposed implementation loads `https://www.googletagmanager.com/gtm.js?id=GTM-W9P9BZNJ` only after a visitor explicitly allows analytics. The container is not requested before consent or after rejection.
- Google Consent Mode defaults are queued as denied before the GTM container is loaded. Analytics consent is updated to granted only after the visitor allows analytics; advertising-related consent remains denied.
- The external Google Tag Manager workspace must contain a Google tag / GA4 configuration tag using Measurement ID `G-EJNVJW582Q`, with its trigger configured appropriately and all tags set to respect consent. The repository change cannot configure the remote Google Tag Manager workspace.
- When consent is withdrawn, the code updates consent to denied and attempts to expire first-party Google Analytics cookies. Already loaded third-party JavaScript cannot be forcibly unloaded from the current page; every tag in the GTM container must honour consent updates.
- The consent manager is loaded through shared `js/script.js`. Pages that do not load the shared script are not automatically covered; keep authentication/recovery/OAuth callback and offline utility pages out of analytics unless separately reviewed.
- `pages/privacy.html` describes the use of GTM and the associated GA4 property.
- No Supabase schema/settings/data, Cloudflare settings, Worker deployments, secrets or Production deployment changes.
- QA required: first visit with no choice (no GTM request), reject (no GTM request), allow (GTM request and GA4 Realtime activity), revisit after allowing (saved choice loads GTM), revisit after rejecting (GTM remains unloaded), and withdraw consent (consent denied and cookies expired where possible).


## 2026-12-09 — Mobile floating launcher layout

- The shared Brevo Conversations setup now positions its round chat launcher at the top-right on narrow viewports (under 768px), keeping it separate from the TechNova AI launcher at the bottom-right. Desktop Brevo positioning remains bottom-right.
- The TechNova AI floating button receives a mobile-specific inset and spacing, including the device bottom safe-area inset, while retaining its desktop position.
- Scope is limited to `js/script.js`, `js/site-features.js`, and this document. The change uses Brevo's documented `BrevoConversationsSetup.buttonPosition` option; no Brevo account settings, Supabase, Cloudflare settings, Worker code, or Production deployment are changed.
- Pull request: [Mobile floating button spacing](https://github.com/Elliots-Boys/TechNova/pull/88). Verify the Brevo launcher style on a real phone: Brevo documents that the `tab` style may remain at the bottom on mobile, while the `round` style follows the configured position.


---

## 54. Brevo newsletter sign-up

**Status:** Implemented on branch `feature/brevo-newsletter-footer-page`; review in the associated pull request before merging.

- Adds a newsletter sign-up panel to the shared footer generated by `js/script.js`, so pages using the shared script display the form.
- Adds the dedicated `pages/newsletter.html` page with a TechNova-branded introduction and the same Brevo-hosted form.
- Uses the user-provided Brevo iframe form endpoint. The form remains hosted and processed by Brevo; TechNova does not collect or store newsletter form submissions itself.
- Adds links to the dedicated newsletter page from the footer and adds the page to `sitemap.xml`.
- No Supabase schema/settings/data, Cloudflare configuration, Worker, secrets, or Production deployment changes.
- QA required on the Cloudflare Preview: verify footer desktop/mobile layout; test both iframe placements; submit a test subscription; confirm double opt-in email and validation; verify the intended Brevo list; check iframe clipping and scrolling.
- No merge or Production deployment performed.


## 55. TechNova Loyalty programme

**Status:** Initial Supabase schema and JWT-protected Edge Function are installed. Website work is in PR review. Confirmation email delivery requires the email endpoint and the new Worker template to be completed and deployed.

- Joining bonus: 100 points, once per account.
- Verified eligible purchases: 1 point per £1, pending a trusted order integration.
- Referral: 200 points to the referring member when a new email-confirmed member joins with their code.
- Birthday: 100 points annually when a birthday is supplied.
- Initial tiers: Bronze (0–999), Silver (1,000–2,499), Gold (2,500+).
- New tables: `loyalty_memberships`, `loyalty_transactions`, `loyalty_rewards`, `loyalty_redemptions`; RLS allows members to read their own records and active rewards only. Browser roles cannot write points or balances.
- Service-role-only RPC records idempotent point transactions; JWT-protected `technova-loyalty` Edge Function handles membership, referral validation, birthday award and summary.
- Website adds `pages/loyalty.html`, `js/loyalty.js`, account and shared-footer links, responsive styles and sitemap entry.
- Rewards are not redeemable until real reward terms and fulfilment are defined. Purchase points remain inactive until verified checkout integration exists.
- Brevo transactional email template **Loyalty Template (ID 7)** is active in the connected Brevo account and uses the `loyalty_welcome` tag. The loyalty PR now changes the Worker source to send this template by `templateId` for loyalty welcome messages only; all other service emails retain their existing inline HTML path. This source change is not deployed to the Cloudflare Worker yet, and the loyalty email endpoint still requires Preview testing before delivery can be called live. Brevo reports the sender domain is not authenticated and may rewrite the sender to an `@brevosend.com` address; authenticate the intended sending domain in Brevo for proper branded delivery.
- QA required: duplicate enrolment, invalid/self referral, confirmed referral award, annual birthday award, member-only RLS, responsive preview and Brevo delivery.
