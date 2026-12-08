import { Link } from "react-router-dom";
import { Wordmark } from "./BrandMark";
import { SocialLinks } from "./SocialLinks";
import { SUPPORT_EMAIL } from "@/shared/config/links";

const YEAR = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <Wordmark height={56} tagline />
      <div className="flex flex-col gap-3 sm:items-end">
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
    </footer>
  );
}
