import { Link } from "react-router-dom";
import { Wordmark } from "./BrandMark";
import { SocialLinks } from "./SocialLinks";
import { SUPPORT_EMAIL } from "@/shared/config/links";
import { SHOWS_STORE } from "@/shared/config/stores";

const YEAR = new Date().getFullYear();

const TRADEMARKS = [
  SHOWS_STORE("play") && "Google Play and the Google Play logo are trademarks of Google LLC.",
  SHOWS_STORE("apple") &&
    "Apple and the Apple logo are trademarks of Apple Inc., registered in the U.S. and other countries. App Store is a service mark of Apple Inc.",
].filter(Boolean);

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-6xl px-5 pt-10 pb-6 text-sm text-muted sm:px-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <Wordmark height={56} tagline />
        <div className="flex flex-col gap-5 sm:items-end">
          <SocialLinks />
          <div className="flex flex-col gap-1 sm:items-end">
            <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-1 font-semibold">
              <Link to="/privacy" className="hover:text-ink">
                Privacy policy
              </Link>
              <Link to="/terms" className="hover:text-ink">
                Terms of use
              </Link>
              <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-ink">
                {SUPPORT_EMAIL}
              </a>
            </nav>
            <p>© {YEAR} Vyomnexara Consulting LLP</p>
          </div>
        </div>
      </div>
      {TRADEMARKS.length > 0 && (
        <p className="mt-8 text-[11px] leading-relaxed text-muted/60">{TRADEMARKS.join(" ")}</p>
      )}
    </footer>
  );
}
