# BrightPath Digital — Engineering Conventions

These are the house standards. All changes — human or AI-authored — must follow them.

1. **Validation lives server-side.** Client-side checks are UX sugar only; every field
   is validated in `src/contact.js` (or a sibling module), never inline in routes.
2. **Every behavior change ships with tests.** New fields, params, or endpoints get
   coverage in `tests/`. Use `supertest` for HTTP behavior, plain unit tests for logic.
3. **No new dependencies** without discussion. The stack is Express + Jest + supertest.
4. **Small, focused modules.** Route wiring in `src/app.js`, logic in dedicated modules.
5. **User-facing copy is friendly and specific.** Error messages say what to fix.
6. **Formatting:** 2-space indent, single quotes, semicolons, trailing commas avoided.
7. **Commits:** imperative mood, one logical change per commit.
