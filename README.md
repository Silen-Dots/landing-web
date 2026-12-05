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

The live QR code on the page uses the app's live-code shape, and `/counter-qr`
makes real counter codes that the SilenDot scanner reads. The barcodes are
illustrations.

Pages: `/`, `/counter-qr`, `/privacy`, `/terms`, `/l/<room>` and `/b/<code>`.
`/b/<code>` is for registered shops in the online version, which is not launched:
shops use the offline counter QR code for now. The host must serve `index.html`
for all of them.

`/l/<room>#<key>` is the app's live QR code. With SilenDot installed, Android
opens the app straight from the camera or Google Lens. That only works while
`/.well-known/assetlinks.json` is served from `https://silendot.com` with the
app's signing fingerprint. Otherwise the page sends Android to Google Play. The
key stays after the `#`, so it never reaches the server.

The store buttons link to Google Play by the app ID (`com.silendot.app`) and to a
placeholder App Store page. Set `VITE_PLAY_STORE_URL` and `VITE_APP_STORE_URL` to
the real listing links once they exist, or change the defaults in
`src/shared/config/stores.ts`.

App screenshots live in `public/screens/` (WebP, 540px wide). Use only shots
with sample details. The privacy and terms text is copied from
`app/lib/features/help/domain/legal_document.dart`; change both together.
