# Task Plan: Home event registration button

## Goal
Make registration obvious in the homepage conference summary shown in the user's screenshot.

## Existing Context
- Reviewed AGENTS.md, README.md, CODESTYLE.md and docs/conference-2027.md.
- Reviewed Landing.tsx/Landing.scss, shared styles/tokens, AppRoutes.tsx and NavBar.tsx.
- Reviewed package.json, tsconfig.json, webpack.config.js, playwright.config.ts and tests/pages.spec.ts.
- The live homepage is Landing; existing registration links use `/register`, which presents pricing and the Zeffy checkout link.

## Expected Behavior
- Always render a prominent Register Now link below the venue in the event summary.
- Use a dark filled button, cream text, a decorative vector arrow and visible keyboard focus.
- Make the button full-width on phones and content-sized at the existing 768px breakpoint.
- Preserve the existing registration flow and event copy.
- Interpret “always shown” as unconditional visibility within this section on all screen sizes, rather than a page-wide floating control.

## Test Plan
- Add desktop/mobile coverage for the summary link, destination, touch-target size, viewport fit, keyboard focus and successful navigation.
- Confirm the new test fails before implementation.
- Capture and review the summary on mobile and desktop; run the full Playwright suite and production build.

## Implementation Plan
1. Add and run the focused regression test.
2. Add a React Router link beneath the venue and responsive styles scoped to Landing.
3. Run tests/build and inspect screenshots.

## Documentation Plan
- Document placement, responsive behavior and verification in README.md.
- Record final validation here.

## Validation Results
- `npm test -- --grep 'home conference summary' --output /tmp/yfg-home-register-before`: both profiles failed because the link was missing, as expected.
- `YFG_CAPTURE_SCREENSHOTS=true npm test -- --output /tmp/yfg-home-register-after`: 41 passed, 3 skipped. The sandbox blocked preview port 4173 on the first attempt; the approved escalated run passed. Existing skips cover unavailable desktop MP4 codecs and mobile-only navigation tests in the desktop profile.
- Reviewed both summary screenshots: the mobile button fills the content width and the desktop button sits below the venue; neither overlaps surrounding copy.
- `npm run build`: passed with existing asset/entrypoint size warnings and a stale browser-mapping notice.
- `git diff --check`: passed. Test artifacts remain in `/tmp`; no development server was started.
