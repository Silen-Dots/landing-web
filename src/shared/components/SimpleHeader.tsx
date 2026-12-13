import { Link } from "react-router-dom";
import { Wordmark } from "./BrandMark";

export function SimpleHeader() {
  return (
    <div className="sticky top-0 z-50 bg-paper/85 backdrop-blur-md">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
        <Link to="/" aria-label="SilenDot home">
          <Wordmark height={40} tagline="sm" />
        </Link>
        <a
          href={`${import.meta.env.BASE_URL}#get`}
          className="rounded-full bg-ink px-4 py-2.5 text-sm font-bold text-white hover:bg-ink-soft"
        >
          Get the app
        </a>
      </header>
    </div>
  );
}
