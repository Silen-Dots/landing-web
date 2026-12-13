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
ink `#0B2545`, emerald `#059669`, mint `#34D399`, paper `#F1F5F9`, Inter for
text and Space Grotesk for headings. They're defined once as Tailwind theme
tokens in `src/index.css`.

The live QR code on the page uses the app's live-code shape. The barcodes are
illustrations.

Pages: `/`, `/try`, `/privacy`, `/terms`, `/l/<room>` and `/b/<code>`.
`/b/<code>` is for registered shops in the online version, which is not launched.
The host must serve `index.html` for all of them.

`/l/<room>#<key>` is the app's live QR code. With SilenDot installed, Android
opens the app straight from the camera or Google Lens. That only works while
`/.well-known/assetlinks.json` is served from `https://silendot.com` with the
app's signing fingerprint. Otherwise the page sends Android to Google Play. The
key stays after the `#`, so it never reaches the server.

The store buttons are the official badges in `src/assets/badges/`, used unchanged
(the Google Play PNG only has its transparent padding trimmed): Google's from
play.google.com/badges, Apple's from its App Store marketing guidelines. Don't
recolour, animate or redraw them. Google Play links by the app ID
(`com.silendot.app`). The App Store badge links to a placeholder page until
`VITE_APP_STORE_URL` is set to the live listing. Set `VITE_PLAY_STORE_URL` to
override the Play link. The footer shows each store's
trademark line only while its badge is shown.

The footer's social icons in `src/assets/social/` are byte-for-byte copies of the
app's official brand files (`app/assets/icons/brands/`, sources in its
`LICENSE.txt`). Show them unaltered, in their own colours, at least 29px tall
(Instagram's minimum) and at least 16px apart (Instagram's clear space).

App screenshots live in `public/screens/` (WebP, 540px wide). Use only shots
with sample details. The privacy and terms text is copied from
`app/lib/features/help/domain/legal_document.dart`; change both together.
