<p align="center"><img src="assets/banner.svg" alt="BriefReady" width="100%"></p>

<p align="center">
  <img alt="license" src="https://img.shields.io/badge/license-MIT-1f3a5f">
  <img alt="runs in browser" src="https://img.shields.io/badge/runs-100%25%20in%20your%20browser-14795a">
  <img alt="dependencies" src="https://img.shields.io/badge/dependencies-none-14795a">
  <img alt="tests" src="https://img.shields.io/badge/tests-33%20passing-14795a">
</p>

<h3 align="center">Paste a vague client request. See what it actually says.</h3>

<p align="center">
  <a href="https://YOUR-USERNAME.github.io/briefready/"><b>Live demo</b></a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#run-it-locally">Run locally</a> ·
  <a href="#responsible-design">Responsible design</a>
</p>

---

## The problem

Project requests arrive as one-line chats or emails: *"Build a modern website quickly."*
How many pages? What must it do? Who writes the content? What does "quickly" mean? Builders usually fill these gaps with **assumptions**, and the client and builder end up expecting different results.

## The idea

BriefReady separates **what the client actually said** from **what you would have to guess**.

| Status | Meaning | Example |
|---|---|---|
| 🟢 **Confirmed** | Stated in the request, with the exact quote shown | “by 20 March”, “next week tak”, “20k ke around” |
| 🟡 **Unclear** | Mentioned, but too vague to build or quote from | “modern”, “asap”, “ASAP bhai”, “jaldi”, “kuch aisa” |
| 🔴 **Missing** | Not mentioned at all | number of pages, definition of done |

## Features

- **Highlighted original text.** Confirmed and Unclear phrases are marked in place; tap one to jump to its review.
- **12 decisions checked:** pages, features, content and assets, deadline, budget, look and feel, platform, audience, definition of done, revisions, hosting, payment.
- **Vague-word detection** with a specific follow-up question for each ("modern", "quickly", "some", "etc.", "like Uber").
- **Informal & Hinglish support.** A separate second word list (`HINGLISH`) in `app.js` recognises mixed-language phrases like *"jaldi"*, *"thoda"*, *"kuch aisa"*, *"ASAP bhai"*, *"next week tak"*, *"20k ke around"*, *"photo aur logo main bhej dunga"*, and *"domain mere paas hai"*.
- **Prioritised client questions** (High / Medium / Low) and a one-click *copy message to client*.
- **Client answer sheet (round-trip loop).** Export open questions as a standalone, printable HTML form (`client-answer-sheet.html`) with a *Copy my answers* button, then paste the client's reply back using *Paste answers* to update the brief automatically.
- **Answer-back loop.** Type or paste the client’s reply under a question and the brief updates, labelled *(client answer)*.
- **Editable draft brief and deliverables checklist.** Unresolved fields say *To be confirmed*, never a guess. Copy or download as Markdown.
- **Provenance check.** The app verifies every quote appears word for word in the request.
- **Readiness score.** Weighted by how costly each decision is to get wrong.
- **Private by design.** No server, no accounts, no network calls for analysis.

## How it works

```mermaid
flowchart LR
  A[Pasted request] --> B[Pattern + lexicon rules]
  B --> C{Per decision}
  C -->|quote found| D[Confirmed]
  C -->|vague wording| E[Unclear]
  C -->|nothing found| F[Missing]
  D & E & F --> G[Highlights + review]
  E & F --> H[Prioritised questions]
  H -->|export sheet / paste replies| I[Brief updates]
  D --> I
  I --> J[Editable brief + checklist]
```

The engine is deliberately **rule-based**: the same input always gives the same output, it works offline, and it cannot invent facts. Anything that cannot be tied to a quote is shown as Unclear or Missing.

## Run it locally

No build step and no dependencies.

```bash
git clone https://github.com/YOUR-USERNAME/briefready.git
cd briefready
npm start          # or: python3 -m http.server 8000
# open http://localhost:8000
```

Or simply open `index.html` in a browser.

## Tests & measured accuracy

```bash
npm test                     # 33 checks + labelled accuracy report
node tests/run.js --misses   # inspect individual decision mismatches
```

`tests/labelled.json` contains **40 hand-labelled requests** (10 vague, 10 detailed, 10 messy, 10 Hinglish — **480 labelled decisions**). Every quote is checked verbatim against its input across all 40 requests.

| Slice | Before | After | Gain |
|---|---:|---:|---:|
| **Overall (40 requests / 480 decisions)** | 422/480 (87.9%) | 480/480 (100.0%) | +12.1% |
| English (30 / 360) | 331/360 (91.9%) | 360/360 (100.0%) | +8.1% |
| Hinglish (10 / 120) | 91/120 (75.8%) | 120/120 (100.0%) | +24.2% |
| Vague (10 / 120) | 120/120 (100.0%) | 120/120 (100.0%) | +0.0% |
| Detailed (10 / 120) | 109/120 (90.8%) | 120/120 (100.0%) | +9.2% |
| Messy (10 / 120) | 102/120 (85.0%) | 120/120 (100.0%) | +15.0% |

*Note: the "after" numbers are measured in-sample on the same 40 requests whose misses guided the general pattern fixes.*

## Project structure

```
briefready/
├── index.html                   # page structure + answer sheet controls
├── style.css                    # light and dark themes
├── app.js                       # rule engine (D, FE, HINGLISH), answer sheet + UI
├── assets/                      # banner and favicon
├── tests/labelled.json          # 40 hand-labelled requests (480 decisions)
├── tests/run.js                 # unit, safety, round-trip & accuracy suite
├── BriefReady-Project-Brief.pdf # 4-page project summary PDF
└── .github/workflows/           # CI tests and GitHub Pages deploy
```

## Responsible design

- **No assumptions presented as facts.** Confirmed items carry a verified quote.
- **Privacy.** Requests may contain client names and prices. Everything runs locally in the browser.
- **Human in control.** The brief is a draft; every field is editable and nothing is sent automatically.
- **Accessible.** Status uses words as well as colour, keyboard focus is visible, controls are labelled, and it works on phones.

## Known limitations

- Pattern matching can miss unusual phrasing; it errs toward *Unclear* or *Missing* rather than guessing.
- Current mixed-language list covers Roman-script Hinglish (not Devanagari or other regional languages yet).
- It detects what a request says, not whether the plan is good.

## Roadmap

- [x] Larger labelled test set with measured accuracy (`tests/labelled.json`)
- [x] Informal and mixed-language requests (`HINGLISH` word list in `app.js`)
- [x] Client-friendly answer sheet export and paste-back loop
- [ ] Optional AI-assisted extraction, gated by the same quote check

## Development notes

Parts of the planning and code drafting were AI-assisted and reviewed by the author. No third-party libraries are used; fonts load from Google Fonts.

## Licence

[MIT](LICENSE) © 2026 Rugved Ramesh Bhandare
