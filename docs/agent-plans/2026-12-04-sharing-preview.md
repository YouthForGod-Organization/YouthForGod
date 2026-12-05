# Task Plan: Branded link-sharing preview

## Goal
Give shared links a clear brown logo on a solid cream background, descriptive preview text and a matching Apple touch icon.

## Existing Context
- Reviewed README.md, AGENTS.md, CODESTYLE.md, public/index.html, webpack.config.js, package.json, Playwright configuration and existing route tests.
- Inspected faviconBlack.png, updatedLogo2.png and the larger public/WhiteTransparentLogo.png source mark.
- The static HTML has no Open Graph or Twitter metadata, and Apple touch icon currently points to a small transparent favicon.
- Webpack copies public assets and also injects a favicon. Existing mobile-menu and FAQ edits remain in the working tree and are outside this task's changes.
- Reviewed Open Graph protocol documentation; metadata must be present in the initial HTML for crawlers that do not run React.

## Expected Behavior
- Shared links advertise a square opaque cream/brown logo, title “Live as Light” and description “May 28–29, 2027 · Citrus Heights, CA”.
- Open Graph identifies the website at https://youth4god.org/ and supplies an absolute HTTPS image URL, dimensions, MIME type and alt text.
- Twitter summary metadata uses the same square image and copy.
- Apple touch icon uses a 180×180 version; browser favicon uses a 32×32 version with matching opaque colors for fallback previews.
- Preserve page layouts and existing original logo files. Metadata is site-wide in this SPA; apps control presentation and preview caching.

## Test Plan
- Add a request-level test requiring metadata in raw HTML and verifying referenced PNG responses and image dimensions, including touch/favicon assets. Confirm it fails before implementation.
- Validate opacity and visual appearance of generated assets; inspect both the square preview and small icon.
- Run targeted sharing, FAQ, navigation, registration and layout tests; run production build.

## Implementation Plan
1. Add failing metadata/asset coverage.
2. Use the imagegen skill to create a square cream/brown version from the existing mark, inspect it, and save project-local preview and icon assets.
3. Add metadata to public/index.html, point touch/favicon links and Webpack favicon injection at matching assets.
4. Verify raw HTML, served files, browser regressions and build output.

## Documentation Plan
Update README with asset locations, metadata ownership, verification commands, deployment requirements and the limit that existing previews may remain cached by messaging apps. Record validation here.

## Image Generation
Used the built-in imagegen tool with `public/WhiteTransparentLogo.png` as the edit target. Output was copied/resized from the generated-images directory into the three public PNG files using macOS `sips`; no original branding file was overwritten. This preserves the recognizable mark as a generated interpretation, not a pixel-identical recolor.

Final prompt:
> Use case: precise-object-edit. Asset type: square website social-sharing icon and Apple touch icon. Input image is the EDIT TARGET: the existing Youth for God standalone arch-and-cross logo. Produce a clean 1024x1024 square PNG. Preserve the existing logo's exact recognizable geometry: the open arch, cross vertical and crossbar, bottom left foot and lower right sweep. Change ONLY colors and composition: solid flat dark brown #736738 for all logo strokes; fully opaque flat cream #FFFBDD for the background across the entire square. Center the unchanged logo shape, fitting its full height within the middle 72% of the square, generous balanced padding. Crisp clean flat silhouette, no outlines around the strokes, no gradients, no shadows, no textures, no text, no extra symbols, no frame, no mockup, no rounded canvas corners. Preserve the supplied mark rather than redesigning it. Background must not be transparent.

## Validation Results
- `npm test -- --grep 'sharing preview' --project 'Desktop Chrome'` failed before implementation because `og:title` was absent, then passed after implementation.
- Final `npm test -- --grep 'sharing preview|navigation|registration|redesigned pages|FAQ page' --workers=1`: 18 passed, 2 expected mobile-only exclusions on desktop.
- Verified all three image files have no alpha channel and have the advertised sizes; visually inspected the generated logo and 180px/32px exports.
- `npm run build` passed with bundle/asset size warnings. The sharing PNG is approximately 740 KiB and is only referenced in metadata; it is not loaded into page content.
- `git diff --check` passed. Documentation includes asset ownership, generation prompt, cache limitations and deployment instructions.
- The user requested committing and pushing all pending work and opening a PR; the sharing changes are included on `feat/mobile-menu-sharing-preview`. Public Viber previews cannot change until deployment and may retain previously cached images afterward.

## Title Correction
The user confirmed the exact sharing title is “Live as Light”. Update both Open Graph and Twitter titles, the existing sharing test and README; validate the sharing test and build.

Title correction validation: the updated assertion failed on the old title first; `npm test -- --grep 'sharing preview'` then passed both browser projects (2 tests), including the production preview build. `git diff --check` passed.
