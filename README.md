# YouthForGod

Youth for God is a React single-page conference site for the 2027 “Living as the Light” conference, centered on Ephesians 5:8. The landing page, media archive, schedule, FAQ and registration pages are always available. Speakers is temporarily hidden.

## Stack.

- React 19 with TypeScript
- React Router for client-side routing
- Webpack for local development and production bundles
- Sass for page and component styling
- Playwright for end-to-end coverage on desktop and mobile viewports

## App Routes

- `/` renders the landing page with 2027 hero artwork, event summary and the current English promo video.
- `/media` renders the 2026 sermon and music video archive.
- `/schedule` renders the Friday/Saturday schedule with times and session titles.
- `/speakers` temporarily redirects to `/` in all builds and has no navigation or footer links. Its source and assets are preserved.
- `/faq` renders current attendee guidance and support links.
- `/register` renders 2027 dates, venue and pricing with a button opening Zeffy registration in a new tab.

## Page Availability

Schedule, FAQ and Register are always linked in the desktop/mobile navigation and footer and support direct visits. No environment variable is needed to enable them. The former `YFG_SHOW_CONFERENCE_PAGES` flag has been removed from the app, build configuration and local environment; any stale hosting value is ignored and can be deleted. Deploy a new build to apply this change to a hosted site.

To restore Speakers later, re-add its import and route in `src/routes/AppRoutes.tsx`, restore its links in `src/components/common/NavBar.tsx` and `Footer.tsx`, and update the route/navigation tests. The page remains in `src/pages/Speakers/`.

## Project Layout

- `src/pages` contains route-level screens and their Sass files.
- `src/components` contains shared navigation, footer, and router helpers.
- `src/styles` contains global tokens, mixins, and shared base styles.
- `public` contains the HTML shell and static assets that must keep their public paths.
- `tests` contains Playwright coverage for the routed user experience.

## Link Sharing and Icons

`public/index.html` supplies site-wide Open Graph and Twitter summary metadata directly in the initial HTML, so sharing crawlers do not need to run React. Shared links advertise **Live as Light**, **May 28–29, 2027 · Citrus Heights, CA**, and the absolute image URL `https://youth4god.org/share-logo-2027.png`. The square image keeps the standalone mark legible in small previews. Individual apps choose their preview layout; metadata does not guarantee an identical card in every app.

- `public/share-logo-2027.png`: opaque 1024×1024 cream/brown sharing image.
- `public/apple-touch-icon-2027.png`: matching 180×180 Apple touch/fallback icon.
- `public/favicon-2027.png`: matching 32×32 browser favicon, also configured in `webpack.config.js` so the injected icon agrees with the HTML.

These assets were created with the built-in imagegen tool using `public/WhiteTransparentLogo.png` as the reference, then resized with macOS `sips`. The prompt requests the existing arch-and-cross mark in brown `#736738` on opaque cream `#FFFBDD`, centered with generous padding and no text, shadows or added symbols. Original logo and favicon sources remain untouched. The full prompt is recorded in the sharing task plan. This is a generated interpretation of the existing mark; the main website branding still uses its original asset.

When updating the preview, edit the static metadata and these assets together. Use a new image filename for a new version and update every image/icon reference and test expectation. Keep absolute HTTPS URLs, PNG MIME type, dimensions and descriptive alternative text accurate. All routes currently share the same conference preview. Test with `npm test -- --grep 'sharing preview'` and `npm run build`; the test checks raw HTML, asset responses, PNG dimensions and opaque RGB format. Deploy the build before testing a new share from the public website. Existing messages and cached previews may retain the old image until the sharing app refreshes them; the repository cannot force a remote cache refresh.

## Local Development

```bash
npm install
npm start
```

The development server runs on port `3000`.

## Testing

```bash
npm test
```

Playwright starts a preview server on port `4173` and exercises the current routes in both desktop Chrome and Mobile Safari profiles.

For MP4 playback coverage, use installed Google Chrome: `PLAYWRIGHT_CHROMIUM_CHANNEL=chrome npm test`. The default bundled Chromium may lack H.264/AAC codecs; in that case only the decoding test skips, while player configuration tests still run. The optional channel override affects tests only. Playback coverage verifies the supplied video's duration, 1080p dimensions, playback progress and play-button dismissal.

## Home Registration Button

The homepage conference summary (`#info`) always includes a dark filled **Register Now** link beneath the venue, so visitors can register without opening navigation. It leads to the existing `/register` page with pricing and Zeffy checkout. The button spans the content width below 768px and fits its label on larger screens, with a 56px minimum height, decorative SVG arrow and shared visible keyboard focus. It stays in the section's normal document flow.

Maintain the link and responsive styles in `src/pages/Landing.tsx` and `src/pages/Landing.scss`. Run `npm test -- --grep 'home conference summary'` to verify desktop keyboard activation, mobile tapping, target size and viewport fit. Add `YFG_CAPTURE_SCREENSHOTS=true` for summary screenshots; run `npm run build` to verify bundling.

## Promo Video

Both `Landing.tsx` (the live `/` route) and `HomePage.tsx` (an unrouted prototype) use `src/assets/y4g-2027-promo.mp4`, derived from the supplied `Y4G Eng Official v4.mp4`. The original 4K, 30 fps, 57-second export is approximately 172 MiB; the web copy is 19.9 MiB at 1920×1080. It uses H.264/yuv420p with the original AAC audio and faststart metadata. Players use native controls, inline mobile playback and metadata-only preloading, with no autoplay. The landing player starts on a black background with a centered, keyboard-accessible play button. Its previous logo/title overlay is removed; the button disappears on playback, and rejected playback displays a message while keeping native controls available. Old 2026 video assets remain in the repository but are no longer bundled into the landing page.

For future videos, supply the original export; conversion beforehand is unnecessary. MP4 with H.264 video and AAC audio is the compatibility baseline. This web copy was generated with FFmpeg (a local asset-preparation tool, not an app dependency):

```bash
ffmpeg -n -i "Y4G Eng Official v4.mp4" -map 0:v:0 -map 0:a:0 \
  -vf scale=1920:1080 -c:v libx264 -preset medium -crf 23 \
  -pix_fmt yuv420p -c:a copy -movflags +faststart src/assets/y4g-2027-promo.mp4
```

Audio copying assumes the input already contains AAC. For other audio codecs, use `-c:a aac -b:a 160k`. Preserve source files outside the bundle, and replace every player source together so browsers cannot fall back to an older promo. Run `npm start` for manual preview and the playback tests above after replacement.

## Conference Photo Gallery

The landing page ends with a full-width, six-photo grid between the event information and footer. It uses the same cream background as the section above and a centered dark “Past Conference moments” title. `src/components/PhotoGallery.tsx` renders the grid and full-photo viewer, its Sass file owns the layout, and `src/data/conferencePhotos.ts` defines photo order and descriptive alternative text.

The first six supplied 2026 conference photos appear in one column on phones below 768px, and two columns with three rows at 768px and above, ending with the speaker sharing a message. Every tile has the same width and height at a given viewport, with a 4:3 aspect ratio, consistent gaps and `object-fit: cover` cropping. All six photos are available together; the grid replaces carousel autoplay and swipe navigation. The cream section spans the page, while the grid uses the shared container and page gutters for balanced margins. The section uses `--color-cream` and the title uses `--color-ink`. Optional `position` values in the photo data adjust crops to keep subjects visible.

Each tile is a keyboard-accessible button with an expand icon. Select a photo to open the complete, uncropped image and descriptive caption in a native modal dialog. Close with the 44px-minimum Close button, Escape, or the backdrop. The dialog contains keyboard focus, restores focus to the selected tile on close, and locks background scrolling while open. No extra runtime dependency is needed.

The six active WebP copies in `src/assets/conference-photos/` load lazily. The worship-leader photo and printing-press screenshot remain as unused assets and are not bundled. Originals remain unchanged outside the bundle. WebP copies were prepared with `cwebp -q 80 -m 6`, resizing the longest edge to 1600 pixels. Source provenance is listed in [conference documentation](docs/conference-2027.md). To replace photos, update the data array and descriptive alt text; preserve the six-photo layout or update the expected count and geometry in `tests/pages.spec.ts`.

Run `npm test -- --grep 'Conference photo gallery|redesigned pages'` to check grid dimensions, photo loading, colors, viewport fit, touch/keyboard opening, closing and focus restoration on desktop/mobile. Add `YFG_CAPTURE_SCREENSHOTS=true` to capture gallery and page screenshots. Use `npm run build` to validate production bundling.

## Visual Design

The November 2026 redesign follows the supplied **Y4G Site v2** mockup: oversized Montserrat headings, Open Sans body copy, cream mastheads, selective thin dividers and square controls, gray-brown accents and natural-color speaker portraits and grayscale media imagery. Original logos, page ordering and full footer information remain in place. Current conference copy follows the 2027 PDF. Both schedule days stay visible; FAQ disclosures and media links retain their existing behavior. Registration now links to hosted Zeffy checkout in a new tab. The home page opens directly with the Living as the Light artwork; the previous introductory heading, date block and View Media CTA have been removed. Media remains available through the navigation and footer.

Thin 1px warm-gray dividers separate the navigation, schedule day headings/rows, speaker rows and FAQ entries. Media cards, the promo video and the registration pricing cards have matching 1px frames. Additional lines separate interior mastheads, the home information/scripture blocks and footer copyright. Controls retain their existing styling. Media links have no underline. Keyboard-only focus indicators remain visible.

Shared colors and spacing live in `src/styles/_variables.scss`. Interior mastheads use the `styles` mixin in `src/styles/_page-hero.scss`; each page imports it from its own stylesheet. Page-specific layouts remain in their component Sass files. Add mobile styles first and extend them with `min-width` queries. The full desktop navigation starts at 1024px so links do not crowd the logo on tablets. Below that breakpoint, a transparent, borderless 48px hamburger button with no visible text opens a full-screen white native dialog covering the page and navbar. It contains large link targets, a highlighted current page, a clear registration action and an icon-only close button. Selecting a link, pressing Escape or using the close button dismisses the menu. The dialog contains keyboard focus, locks background scrolling and restores focus to the hamburger on dismissal. Entering the desktop layout closes it. Navigation state is exposed through `aria-expanded` and `aria-controls`. Navigation tracks pointer versus keyboard input at the document level so Safari does not draw a focus box around Close or the hamburger after touch interaction or focus restoration. Keyboard opening, navigation and switching to keyboard input outside the header preserve visible focus indicators. The document listeners are removed when navigation unmounts. Focus still begins on Close and returns to the hamburger after dismissal. Registration arrows in the navigation and Zeffy button are decorative inline SVGs using `currentColor`, avoiding iOS emoji substitution for Unicode arrows. Keep these icons out of accessible link names with `aria-hidden="true"`. Run `npm test -- --grep "navigation|registration|redesigned pages"` for touch/keyboard focus, icon, route, checkout and responsive regression coverage.

Run `npm start` to preview locally. Validate all public pages:

```bash
npm test
npm run build
```

For full-page desktop and mobile screenshots of each available route, run `YFG_CAPTURE_SCREENSHOTS=true npm test -- --grep "redesigned pages"`. Images are written into the matching test output directories under `test-results/`. The responsive checks cover viewport overflow, original header/footer branding and mobile-menu navigation.

The home hero artwork is `public/living-as-the-light-hero.jpg`, a 2400×1349 JPEG derived from the supplied “Living as the Light-2 2.png” (the updated “Live as Light” design). At widths below 768px, the hero uses `public/living-as-the-light-hero-mobile-v2.jpg`, a 1079×1920 (approximately 9:16) JPEG derived from the newly supplied `1.PNG` (“Live as Light”, December 4, 2026). At 768px and above, it uses the 16:9 landscape artwork. Both images display uncropped with descriptive alternative text; picture sources and HTML preloads use matching breakpoints. Current event copy follows the supplied 2027 PDF; the media archive remains from 2026 and the home promo is the current English video.

The current mobile hero was prepared without cropping or generative edits using `sips -s format jpeg -s formatOptions 80 -Z 1920 /path/to/1.PNG --out public/living-as-the-light-hero-mobile-v2.jpg` (about 544 KiB). The original 1687×3000 source remains unchanged. The previous mobile JPEG is retained but no longer referenced by the page or preload. Keep the mobile picture source, intrinsic dimensions and preload URL synchronized. Run `YFG_CAPTURE_SCREENSHOTS=true npm test -- --grep "landing page opens|redesigned pages" --workers=1` to verify image selection, aspect ratio and viewport layout; hero screenshots are saved in the test output directories.

## Conference Content

See [2027 conference content](docs/conference-2027.md) for the source, full schedule, registration confirmation and outstanding speaker portraits. Current dates, venue, sermon summaries and scripture references live in `src/data/conference.ts`. Registration uses the user-supplied [Zeffy form](https://www.zeffy.com/en-US/ticketing/live-as-light). The registration page shows $40 early-bird pricing through December 31, 2026 and $60 general registration starting January 1, 2027. The prominent “Register on Zeffy” link opens a new tab with `noopener noreferrer`, accompanied by provider/new-tab guidance, a reminder to review form terms and a support email. The previous Subsplash iframe and fallback are removed.

Prices and dates are informational copy in `src/pages/Registration/Registration.tsx`; both tiers remain visible, and Zeffy controls actual checkout pricing and availability. Changing the website does not configure Zeffy ticket prices or sale dates. Update the component and registration assertions together when details change. Cards stack on mobile and display side by side at 768px and above. Run `npm test -- --grep "registration page shows|registration opens"` to verify prices, dates, support, viewport fit and new-tab navigation on desktop and mobile. The navigation test intercepts Zeffy locally and does not submit or test a real payment. Add `YFG_CAPTURE_SCREENSHOTS=true` for registration screenshots; run `npm run build` for production validation.

Schedule rows display times and titles only. Detailed teaching notes remain in `src/data/conference.ts` for reference and are not rendered below each session.

### Current palette

| Color | Use |
| --- | --- |
| `#FFFFFF` | Navbar/mobile menu, main page backgrounds, schedule day headers and cards |
| `#FFFBDD` | Interior mastheads and home information section |
| `#878063` | Gray-yellow support panel and divider accents |
| `#736738` | Gray-brown buttons and footer |
| `#8396BA` | Reserved blue accent; not used for large page backgrounds |
| `#8A96A8` | Media placeholder surfaces |

Semantic tokens in `src/styles/_variables.scss` own the palette. Interior page mastheads use `#FFFBDD`. Speaker image areas use neutral backgrounds with unfiltered photos. Dark text is used on smaller blue/gray-yellow surfaces; cream text is used on brown buttons and footer. The artwork, content and layouts are unchanged. Zeffy controls its hosted checkout appearance; local pricing cards use the shared cream and brown palette.

Desktop navbar links use text-only brown hover, focus and active states on white, without a background fill. Mobile links use a cream background for these states. The Register button retains its brown background on hover.
