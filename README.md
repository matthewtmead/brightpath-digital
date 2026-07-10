# BrightPath Digital — Marketing Site

Demo web application used by SPR's live agentic-delivery sandbox. A small Express
site with a contact form, JSON contact API, and a Jest test suite.

This repo is the target codebase for live "ticket → code + tests + PR" runs: an AI
agent implements small tickets here, following [CONVENTIONS.md](CONVENTIONS.md),
with every change verified by `npm test`.

## Run

```bash
npm install
npm start          # serves on :3000
npm test           # jest suite
```
