# Task Plan: Correct mobile menu focus and arrow rendering

## Goal
Fix the iPhone close-button outline after touch opening and emoji rendering of registration arrows.

## Existing Context
- Reviewed supplied iPhone screenshot, NavBar.tsx/SCSS and existing mobile dialog tests.
- Reviewed README.md, CODESTYLE.md, AGENTS.md, shared focus styles, registration component, package.json and Playwright/build configuration earlier in this session.
- Reviewed the previous icon-only mobile toggle plan. The native dialog focuses Close automatically; its focus-visible rule can show an outline after touch opening in Safari.
- Navigation and the new Zeffy button use a Unicode arrow that iOS may render as emoji.

## Expected Behavior
- Touch opening and pointer interaction show a borderless Close control without a focus outline.
- Keyboard opening/navigation keeps a visible focus indicator, focus containment, Escape dismissal and focus restoration.
- Navigation and Zeffy registration arrows use decorative inline SVG strokes and inherit link color across platforms.
- Preserve all routes, link destinations, button labels and checkout behavior.

## Test Plan
- Add a touch-open outline regression and keyboard focus regression, exercising the mobile layout on both browser engines.
- Verify registration arrows use a decorative vector, with no text glyph available for emoji rendering.
- Confirm failures first, then run relevant navigation/registration/layout tests and production build.
- Inspect a mobile menu screenshot.

## Implementation Plan
1. Add failing focus and icon coverage.
2. Track dialog input mode from opening click and keyboard/pointer events; suppress Close focus outline only in pointer mode.
3. Replace the two registration arrow glyphs with small inline SVGs.
4. Validate and review the diff; update documentation.

## Documentation Plan
Update README navigation guidance and record validation in this plan.

## Additional Requested Copy Update
The user also requested removal of the “You – a lit’L Christian?” phrase from the FAQ theme answer. Reviewed FAQ.tsx and conference documentation. Replace the answer with “Living as the Light. Explore what it means to be light in the Lord and walk as children of light (Ephesians 5:8).” Update the conference documentation to distinguish the public wording from the original PDF. This is a small copy-only change; use existing FAQ checks and source review rather than adding a test that duplicates the sentence.

## Validation Results
- Initial focused run: five failures reproduced the missing vector arrows and Safari's visible Close outline after touch; one desktop exclusion skipped.
- Keyboard coverage also exposed Safari losing trigger focus after Escape. Escape is now handled before its browser default, and the dialog close event explicitly restores trigger focus. Pointer-to-keyboard switching is tested with ArrowDown without relying on platform-specific Tab traversal preferences.
- Final `YFG_CAPTURE_SCREENSHOTS=true npm test -- --grep 'navigation|registration|redesigned pages|FAQ page' --workers=1`: 16 passed, 2 expected mobile-only skips on desktop. Earlier parallel screenshot capture encountered a WebKit timeout; the final sequential run completed normally.
- `npm run build`: passed with existing bundle/asset size warnings and browser-mapping age notice.
- `git diff --check`: passed. Reviewed the final Mobile Safari menu screenshot: no Close outline after touch and a plain vector registration arrow.
- Generated screenshots were moved outside the repository to temporary directory `yfg-mobile-menu-validation-3s1vxvr4`.
- README and conference documentation reflect the final behavior. The user requested committing and pushing all pending work and opening a PR; this fix is included on `feat/mobile-menu-sharing-preview`.
