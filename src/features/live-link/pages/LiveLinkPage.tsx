import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { SimpleHeader } from "@/shared/components/SimpleHeader";
import { SiteFooter } from "@/shared/components/SiteFooter";
import { StoreLinks } from "@/shared/components/StoreLinks";
import { AVAILABLE_STORES, IS_RELEASED, STORES_OPEN } from "@/shared/config/stores";

const ROOM = /^[A-Za-z0-9_-]{22}$/;
const KEY = /^#[A-Za-z0-9_-]{43}$/;
const REDIRECT_AFTER_MS = 1500;

const isAndroid = () => /Android/i.test(navigator.userAgent);

export default function LiveLinkPage() {
  const { room = "" } = useParams();
  const [hash] = useState(() => window.location.hash);
  const isValid = ROOM.test(room) && KEY.test(hash);
  const play = AVAILABLE_STORES.find((s) => s.key === "play");
  const [toPlay] = useState(() => isValid && IS_RELEASED && STORES_OPEN && Boolean(play) && isAndroid());

  useEffect(() => {
    document.title = "Open this code in SilenDot";
  }, []);

  useEffect(() => {
    if (!toPlay || !play) return;
    const timer = window.setTimeout(() => window.location.replace(play.url), REDIRECT_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [toPlay, play]);

  return (
    <>
      <SimpleHeader />
      <main className="mx-auto max-w-3xl px-5 pt-8 pb-16 sm:px-8 lg:pt-14">
        {isValid ? (
          <>
            <h1 className="max-w-[20ch] text-3xl font-bold tracking-tight sm:text-4xl">
              Someone wants to share their details with you.
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
              This is a SilenDot live code. Open it in the SilenDot app and their details arrive on your phone,
              encrypted, once they tap the number on your screen.
            </p>
            <a
              href={`silendot://l/${room}${hash}`}
              className="lift mt-8 inline-block rounded-full bg-brand-500 px-6 py-3 font-bold text-white hover:bg-ink"
            >
              Open in SilenDot
            </a>
            <div className="mt-12 rounded-2xl border border-line bg-surface p-6">
              <p className="text-lg font-bold">{IS_RELEASED ? "Don’t have SilenDot yet?" : "SilenDot is on its way."}</p>
              <p className="mt-1 text-muted">
                {toPlay
                  ? "Taking you to Google Play. Once it’s installed, ask them to show their code again."
                  : "Install it, then ask them to show their code again. Live codes last 45 seconds."}
              </p>
              <StoreLinks className="mt-4" />
            </div>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">This code isn’t complete.</h1>
            <p className="mt-4 text-lg text-muted">Scan it again, ideally inside the SilenDot app.</p>
          </>
        )}
        <Link to="/" className="mt-10 inline-block font-semibold text-brand-500 hover:text-ink">
          What is SilenDot?
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
