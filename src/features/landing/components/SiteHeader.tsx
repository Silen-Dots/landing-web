import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Wordmark } from "@/shared/components/BrandMark";

const LINKS = [
  { href: "#live", label: "Live share" },
  { href: "#contacts", label: "Contacts" },
  { href: "#privacy", label: "Privacy" },
  { href: "#business", label: "For shops" },
  { href: "#faq", label: "FAQ" },
];

const TRACKED = [...LINKS.map((link) => link.href.slice(1)), "get"];

const sectionAt = (line: number) => {
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (atBottom) return TRACKED[TRACKED.length - 1] ?? null;
  let current: string | null = null;
  for (const id of TRACKED) {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    if (top !== undefined && top <= line) current = id;
  }
  return current;
};

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      setActive(sectionAt(window.innerHeight * 0.35));
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.current?.style.setProperty("scale", `${max > 0 ? Math.min(1, window.scrollY / max) : 0} 1`);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className={`sticky top-0 z-50 border-b bg-paper/85 backdrop-blur-md transition-colors duration-200 ${
        scrolled ? "border-line" : "border-transparent"
      }`}
    >
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-8">
        <a href="#top" aria-label="SilenDot home" className="shrink-0">
          <Wordmark height={40} tagline="sm" />
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-7 text-sm font-semibold text-muted lg:flex">
          {LINKS.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative py-1 transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-left after:rounded-full after:bg-brand-500 after:transition-transform after:duration-300 hover:text-ink ${
                  isActive ? "text-ink after:scale-x-100" : "after:scale-x-0"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <Link
            to="/try"
            className="rounded-full px-2 py-2.5 text-[13px] font-bold whitespace-nowrap text-brand-500 transition-colors hover:bg-brand-50 sm:px-4 sm:text-sm"
          >
            Try the app
          </Link>
          <a href="#get" className="lift rounded-full bg-ink px-3.5 py-2.5 text-[13px] font-bold whitespace-nowrap text-white hover:bg-ink-soft sm:px-4 sm:text-sm">
            Get the app
          </a>
        </div>
      </header>
      <div
        ref={progress}
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-linear-to-r from-brand-500 to-mint"
        style={{ scale: "0 1" }}
      />
    </div>
  );
}
