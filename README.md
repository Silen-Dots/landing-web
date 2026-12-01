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

Pages: `/`, `/counter-qr`, `/privacy`, `/terms`, and `/b/<code>`, where a
registered shop's QR code lands when scanned with a phone camera instead of the
app. The host must serve `index.html` for all of them.

`VITE_PLAY_STORE_URL` and `VITE_APP_STORE_URL` turn the "Coming soon" text into
store buttons. `VITE_BUSINESS_PORTAL_URL` is the SilenDot for Business sign-up
link; without it the production build offers an email link instead.

App screenshots live in `public/screens/` (WebP, 540px wide). Use only shots
with sample details. The privacy and terms text is copied from
`app/lib/features/help/domain/legal_document.dart`; change both together.
