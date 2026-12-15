import { Link } from "react-router-dom";
import { Wordmark } from "./BrandMark";
import { SocialLinks } from "./SocialLinks";
import { COMPANY, SUPPORT_EMAIL } from "@/shared/config/links";
import { SHOWS_STORE } from "@/shared/config/stores";

const YEAR = new Date().getFullYear();

const TRADEMARKS = [
  SHOWS_STORE("play") && "Google Play and the Google Play logo are trademarks of Google LLC.",
  SHOWS_STORE("apple") &&
    "Apple, the Apple logo and iPhone are trademarks of Apple Inc., registered in the U.S. and other countries and regions. App Store and iCloud are service marks of Apple Inc., registered in the U.S. and other countries and regions.",
].filter(Boolean);

const DISCLAIMER =
  "The content on silendot.com, including app screens, demonstrations, sample data, names, phone numbers, email addresses, company names and social media handles, is fictitious and provided solely to explain the features of SilenDot. It does not depict, refer to or concern any real person or organisation, and any resemblance is purely coincidental. The content is not intended to identify, represent, influence or affect any individual or entity. Third-party trademarks belong to their respective owners, and their mention does not imply affiliation or endorsement. App screens are illustrative and may differ from the current version of the app. Vyomnexara Consulting LLP accepts no liability for any reliance placed on, or inference drawn from, such illustrative content.";

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-6xl px-5 pt-12 pb-8 text-center text-sm text-muted sm:px-8 sm:pt-10 sm:pb-6 sm:text-left">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
        <Wordmark height={56} tagline className="max-sm:[&_img]:h-11 max-sm:[&_img]:w-auto" />
        <div className="flex flex-col items-center gap-6 sm:items-end sm:gap-5">
          <SocialLinks className="justify-center sm:justify-end" />
          <div className="flex w-full flex-col items-center gap-3 border-t border-line pt-6 sm:w-auto sm:items-end sm:gap-1 sm:border-0 sm:pt-0">
            <nav
              aria-label="Legal"
              className="flex flex-wrap justify-center gap-x-5 gap-y-2 sm:justify-end sm:gap-y-1"
            >
              <Link to="/privacy" className="hover:text-ink">
                Privacy policy
              </Link>
              <span aria-hidden="true" className="h-4 w-px self-center bg-muted/40" />
              <Link to="/terms" className="hover:text-ink">
                Terms of use
              </Link>
              <span aria-hidden="true" className="hidden h-4 w-px self-center bg-muted/40 md:block" />
              <a href={`mailto:${SUPPORT_EMAIL}`} className="basis-full hover:text-ink sm:text-right md:basis-auto">
                {SUPPORT_EMAIL}
              </a>
            </nav>
            <p>
              © {YEAR}{" "}
              <a href={COMPANY.url} className="underline-offset-2 hover:text-ink hover:underline">
                {COMPANY.name}
              </a>
            </p>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-8 flex max-w-md flex-col gap-2 text-[11px] leading-relaxed text-muted/60 sm:mx-0 sm:max-w-none">
        {TRADEMARKS.length > 0 && <p>{TRADEMARKS.join(" ")}</p>}
        <p>
          <span className="font-semibold">Disclaimer.</span> {DISCLAIMER}
        </p>
      </div>
    </footer>
  );
}
