import { Link } from "react-router-dom";
import { Wordmark } from "./BrandMark";

const YEAR = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <Wordmark height={56} tagline />
      <div className="flex flex-col gap-1 sm:items-end">
        <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-1 font-semibold">
          <Link to="/privacy" className="hover:text-ink">
            Privacy policy
          </Link>
          <Link to="/terms" className="hover:text-ink">
            Terms of use
          </Link>
          <a href="mailto:support@silendot.com" className="hover:text-ink">
            support@silendot.com
          </a>
        </nav>
        <p>© {YEAR} Vyomnexara Consulting LLP</p>
      </div>
    </footer>
  );
}
