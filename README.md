# Supply List Matcher

> Independent concept for a job application. Not affiliated with or endorsed by Frontier Dental. Sample data only.

**Live demo:** https://meetdesai-frontier-concept.pages.dev

## What it does
Paste a messy dental-clinic supply list ("nitrile gloves medium - 10 bx", "2x saliva ejectors blue"). Each line is
matched to a product in a sample catalogue, the quantity is read, and anything uncertain is flagged for a rep to review.
Built on Cloudflare Pages Functions and Workers AI (Llama 4 Scout).

## How I directed Claude Code
- **Specs first.** I wrote the goal, the catalogue shape and the review-flag behaviour before any code.
- **Guardrails.** The model may only pick from a shortlist. Personal details are removed before it sees text.
  Instructions hidden inside a list line are treated as data.
- **Tests.** Cases for the happy path, an off-list model pick, a planted "ignore previous instructions" line,
  redaction, and model failure.
- **Fixes.** I fed failures back and had Claude Code fix the code, then re-ran the tests.

## What I learned
- **Models get retired.** The model I first used was retired, and the app broke. It now falls back to rule-based
  matching and says so, instead of failing.
- **Validate in code, not just the prompt.** Telling the model "pick only from the options" is a request. Checking that
  the SKU is in the shortlist is a guarantee.

## Layout
`public/` UI and brief, `functions/api/match.js` the endpoint, `functions/_lib/catalog.js` sample catalogue,
`CLAUDE.md` project rules for the agent.
