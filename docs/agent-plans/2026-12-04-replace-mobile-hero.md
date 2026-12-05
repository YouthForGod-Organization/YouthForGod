# Task Plan: Replace mobile hero artwork

## Goal
Use the newly supplied `1.PNG` as the mobile home hero.

## Existing Context
Reviewed README.md, conference documentation, the original mobile hero plan, Landing.tsx/SCSS, public/index.html and existing landing/viewport tests. Project instructions and build/test configuration were reviewed earlier in this session. The new source is 1687×3000; the existing web asset is 1080×1920. The picture source and preload switch at 768px, and CSS displays the full image with automatic height.

## Expected Behavior
Below 768px, show the supplied Live as Light artwork with its scripture and date fully visible. Preserve the desktop artwork, breakpoint and uncropped rendering. Use a new filename so browsers request the replacement instead of relying on the cached old asset.

## Test Plan
Update the existing mobile image-selection assertion first and confirm it fails. Run landing and responsive coverage on desktop and Mobile Safari against the production build. Inspect a mobile screenshot and verify the image dimensions.

## Implementation Plan
1. Update the existing expected mobile image URL.
2. Convert the supplied image to an optimized JPEG, preserving the artwork without generative changes or cropping.
3. Update the mobile picture source and matching preload to `living-as-the-light-hero-mobile-v2.jpg`.
4. Validate selection, aspect ratio, layout and build; retain original source and prior asset.

## Documentation Plan
Update README and conference documentation with the new source, asset filename and conversion instructions; record validation here.

## Validation Results
- Updated mobile image assertion failed first because the old URL was still selected.
- Optimized JPEG is 1079×1920 and approximately 544 KiB; the picture source dimensions match. The original 1687×3000 image and previous mobile asset remain untouched.
- `YFG_CAPTURE_SCREENSHOTS=true npm test -- --grep 'landing page opens|redesigned pages' --workers=1`: 4 passed across desktop Chrome and Mobile Safari, including the production preview build.
- The initial sandboxed preview was blocked on port 4173; the approved rerun passed.
- Repeated the mobile landing test after hiding the sticky header only during screenshot capture so it cannot cover the top of the captured image: 1 passed. Reviewed the full mobile artwork, including Ephesians 5:8 and the date.
- `git diff --check` passed. Screenshots were archived outside the repository. The user requested commit, push and PR creation; this update is prepared on `feat/updated-mobile-hero` against the latest `develop`.
