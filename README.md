# BriefReady — Round 2 Functional MVP

BriefReady turns a pasted client request into an editable draft project brief.

## Run locally
Open `index.html` in a modern browser, choose **Try example** or paste a request, then select **Generate draft brief**. Review and edit the Confirmed, Unclear, Missing, checklist and client-question sections. Copy or download the final brief.

## Features
- Preserves the original request verbatim.
- Extracts detectable requirements with their source phrases.
- Separates Confirmed requirements, Unclear wording and Missing decisions.
- Flags selected vague terms such as “modern”, “simple”, “quickly” and “ASAP”.
- Generates a deliverables checklist and prioritised client questions.
- Supports editing, adding/checking deliverables, copying and downloading.

## Technology and privacy
HTML5, CSS3 and vanilla JavaScript. Rule-based matching runs locally in the browser. No external AI model, API, backend, database, analytics or third-party JavaScript library is used. Pasted request text is not sent to a server by this implementation.

## Automated smoke test
Run with Node.js:
```bash
node test.js app.js
```
The included test record reports **14/14 checks passed** for the sample test harness. This is a smoke test, not independent user testing or production-grade validation.

## Publish with GitHub Pages
1. Create a **public** GitHub repository.
2. Upload all files in this repository to the repository root.
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/(root)`, then Save.
5. Wait for GitHub Pages to show the live site URL. Test it in a private/incognito browser window.

## Important limitations
Pattern matching can miss paraphrases, context, negation and uncommon terminology. The generic missing-field checklist may flag irrelevant decisions. A human must review the draft and confirm unresolved scope with the client.

## Submission integrity
This package contains the source files and test harness. It does not itself create a public GitHub repository, a hosted website, a Google Drive share link, independent user research or a completed QA campaign. Those require publishing through the team's accounts and genuine activity.
