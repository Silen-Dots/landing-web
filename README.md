# SilenDot — landing page

The marketing site. Vite + React 19 + Tailwind v4 (via `@tailwindcss/vite`, no
PostCSS or Tailwind config) + react-router.

```sh
npm install
npm run dev        # http://localhost:5174
npm run build      # type-check + production build into dist/
npm run lint       # oxlint
```

Colours and type match the Flutter app (`app/lib/core/theme/app_colors.dart`):
ink `#0B2545`, emerald `#059669`, mint `#34D399`, paper `#F1F5F9`, set in
Inter. They're defined once as Tailwind theme tokens in `src/index.css`. The font
files are in `src/assets/fonts/`, so the site never calls Google Fonts.

The live QR code on the page uses the app's live-code shape. The barcodes are
illustrations.

Pages: `/`, `/try`, `/privacy`, `/terms`, `/l/<room>` and `/b/<code>`.
`/b/<code>` is for registered shops in the online version, which is not launched.
The host must serve `index.html` for all of them.

`/l/<room>#<key>` is the app's live QR code. With SilenDot installed, Android
opens the app straight from the camera or Google Lens. That only works while
`/.well-known/assetlinks.json` is served from `https://silendot.com` with the
app's signing fingerprint. Otherwise the page sends Android to Google Play, once
that store is open. The key stays after the `#`, so it never reaches the server.

For search engines, `scripts/prerender.ts` runs at the end of `npm run build`. It
writes the home page and `/try` as full HTML, adds each page's title, description
and canonical link, and adds the app's structured data to the home page. It also
writes `404.html`, the empty shell GitHub Pages serves for every other route,
marked `noindex`. Anything these two pages read from the browser must wait for an
effect or use a server fallback like `usePrefersStill`. When you add a public page,
add it to `public/sitemap.xml` too.

The store buttons are the official badges in `src/assets/badges/`, used unchanged
(the Google Play PNG only has its transparent padding trimmed): Google's from
play.google.com/badges, Apple's from its App Store marketing guidelines. Don't
recolour, animate or redraw them. Google Play links by the app ID
(`com.silendot.app`) and the App Store badge to the live India listing. Set
`VITE_PLAY_STORE_URL` or `VITE_APP_STORE_URL` to override them. Each store has an
`isOpen` flag in `src/shared/config/stores.ts`: while it is `false`, a "Coming
soon" pill replaces that store's badge. The footer shows each store's
trademark line only while its badge is shown.

The footer's social icons in `src/assets/social/` are byte-for-byte copies of the
app's official brand files (`app/assets/icons/brands/`, sources in its
`LICENSE.txt`). Show them unaltered, in their own colours, at least 29px tall
(Instagram's minimum) and at least 16px apart (Instagram's clear space).

App screenshots live in `public/screens/` (WebP, 540px wide). Each one also needs a
270px and a 400px copy for small screens:
`cwebp -q 82 -m 6 -sharp_yuv -resize 270 0 x.webp -o x-270.webp`. Use only shots
with sample details. The privacy and terms text is copied from
`app/lib/features/help/domain/legal_document.dart`; change both together.
