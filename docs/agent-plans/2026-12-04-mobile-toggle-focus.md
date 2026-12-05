# Task Plan: Remove the mobile hamburger touch outline

## Goal
Remove the brown box around the hamburger after touch navigation while retaining visible keyboard focus.

## Existing Context
Reviewed the supplied screenshot, NavBar.tsx/SCSS, existing navigation tests and the mobile-menu-icons plan. README, AGENTS, CODESTYLE, shared focus rules and build/test setup were reviewed earlier in this session. The prior fix suppresses only Close's outline; returning focus to the hamburger can still show Safari's focus-visible outline.

## Expected Behavior
Both mobile controls stay borderless after touch opening, closing and following navigation links. Keyboard navigation, including switching to keyboard from outside the header, restores visible focus indicators. Focus restoration, Escape dismissal and navigation remain unchanged.

## Test Plan
Extend existing mobile tests to check the hamburger outline after touch closing and link navigation. Extend keyboard coverage to check the restored trigger outline and pointer-to-keyboard transition. Confirm the new assertions fail before implementation; rerun navigation and responsive tests and production build. Review a screenshot after touch dismissal.

## Implementation Plan
1. Add failing outline assertions.
2. Share pointer/keyboard mode across both controls using document input events so keyboard transitions outside the header are recognized.
3. Scope outline suppression to these two navigation controls in pointer mode.
4. Verify tests and build, update documentation.

## Documentation Plan
Update README navigation guidance and record validation in this plan.

## Validation Results
- The new touch-dismissal assertion failed first in Mobile Safari: the hamburger outline was solid instead of none.
- `YFG_CAPTURE_SCREENSHOTS=true npm test -- --grep 'navigation|redesigned pages' --workers=1`: 10 passed, 2 expected mobile-only exclusions on desktop. The production build ran successfully through Playwright's configured `npm run preview:test` command.
- The sandbox initially blocked preview port 4173; the approved rerun completed successfully.
- Reviewed the screenshot after touch dismissal: the hamburger has no surrounding box. Keyboard outline and switching to keyboard outside the header also pass.
- `git diff --check` passed. Generated screenshots were archived outside the repository.
- The user requested commit, push and PR creation; this fix is prepared on `fix/mobile-hamburger-focus` against the latest `develop`.
