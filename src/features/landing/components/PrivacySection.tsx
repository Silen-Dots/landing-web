const POINTS = [
  {
    title: "Encrypted on your phone",
    body: "Your details live in an encrypted store, locked with a key from your phone’s secure keystore.",
  },
  {
    title: "No account, nothing uploaded",
    body: "There’s no sign-up and no login. Your details stay on your phone, and QR codes and barcodes work offline.",
  },
  {
    title: "Labels, not values",
    body: "The share screen names what’s in the code, like “Phone number”. The person behind you never sees the number.",
  },
  {
    title: "You pick every time",
    body: "Nothing goes into a code unless you tick it. Close the code once it’s scanned and it’s gone.",
  },
  {
    title: "App lock",
    body: "Ask for your fingerprint, face or phone PIN every time SilenDot opens.",
  },
  {
    title: "New phone, same details",
    body: "Move everything from your old phone to the new one, encrypted end to end, or keep a password-locked backup file.",
  },
];

export function PrivacySection() {
  return (
    <section id="privacy" className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="max-w-[20ch] text-3xl font-bold tracking-tight sm:text-4xl">
          Built so your details stay yours.
        </h2>

        <ul className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {POINTS.map((point) => (
            <li key={point.title} className="flex gap-4">
              <span aria-hidden="true" className="mt-2 size-2.5 shrink-0 rounded-full bg-brand-500" />
              <div>
                <h3 className="text-lg font-bold">{point.title}</h3>
                <p className="mt-2 leading-relaxed text-on-ink-muted">{point.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
