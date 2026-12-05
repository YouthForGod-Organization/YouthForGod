# Task Plan: Zeffy registration and pricing

## Goal
Replace the Subsplash embed with a new-tab Zeffy registration link and clear conference prices.

## Existing Context
- Reviewed README.md, AGENTS.md, CODESTYLE.md and docs/conference-2027.md.
- Reviewed Registration.tsx/Registration.scss, conference.ts, shared styles and related FAQ/navigation references.
- Reviewed tests/pages.spec.ts, package.json, playwright.config.ts, tsconfig.json and webpack.config.js.
- React route `/register` currently embeds Subsplash with a fallback link. Playwright covers desktop Chrome and Mobile Safari using the production preview.

## Expected Behavior
- Preserve event dates, venue and existing Register navigation.
- Show $40 early-bird registration through December 31, 2026; $60 general registration starts January 1, 2027, as confirmed by the user.
- Open https://www.zeffy.com/en-US/ticketing/live-as-light in a new tab from a prominent Register on Zeffy link, with explicit new-tab guidance.
- Retain a pricing/deadline/refund reminder and show a support email link. Remove the iframe and redundant fallback.
- Display both price tiers as informational copy; Zeffy controls actual availability and charges. No automatic price switching or payment configuration changes.

## Test Plan
- Update the registration test first to check both prices/dates, provider guidance, support, and absence of iframe.
- Add a controlled popup navigation test using an intercepted Zeffy response; verify destination, original page preservation and safe new-tab attributes without contacting checkout.
- Check registration viewport fit on both browser profiles and capture screenshots for visual review.
- Run targeted tests to confirm failure before implementation, then run the full suite and production build.

## Implementation Plan
1. Add failing registration coverage.
2. Replace iframe markup with responsive pricing cards and a Zeffy link using existing palette and typography.
3. Remove obsolete registration-only embed styles and unused provider copy.
4. Verify tests, build and mobile appearance.

## Documentation Plan
- Update README.md and docs/conference-2027.md with the new provider, confirmed pricing, checkout ownership and verification command.
- Record validation results in this plan.

## Validation Results
- Before implementation: `npm test -- --grep 'registration page shows|registration opens'` failed all four cases because pricing and the Zeffy link were absent, as expected.
- After implementation: `YFG_CAPTURE_SCREENSHOTS=true npm test` completed with 34 passed, 3 skipped and one unrelated Mobile Safari home-page load timeout. All four registration cases passed. The sandbox initially blocked preview port 4173; the suite ran with approved escalation.
- `npm test -- --grep 'landing page navigation routes visitors to media' --project 'Mobile Safari'` passed on rerun (1 test). No unrelated source changes were made.
- The three skips are existing desktop-only exclusions: two mobile-menu tests and one MP4 playback test where bundled Chromium lacks codecs.
- `npm run build` passed with existing asset/entrypoint size warnings and a stale browser-mapping notice.
- Desktop and mobile registration screenshots were visually reviewed; cards, dates, CTA and support copy fit correctly. Generated screenshots and timeout artifacts were moved outside the repository to the temporary `yfg-zeffy-validation-oq2y0brw` directory.
- `git diff --check` passed. Zeffy payment processing and ticket configuration were not modified or tested.
