import { useEffect, useRef, useState } from "react";
import { Menu, ShieldCheck, X } from "lucide-react";
import { Link } from "react-router-dom";
import { Wordmark } from "@/shared/components/BrandMark";

const LINKS = [
  { href: "#share", label: "How it works" },
  { href: "#feature-billing", label: "Billing Counter" },
  { href: "#feature-identity", label: "Identity Hub" },
  { href: "#feature-contacts", label: "Contacts" },
  { href: "#privacy", label: "Privacy" },
  { href: "#faq", label: "FAQ" },
];

const TRACKED = LINKS.map((link) => link.href.slice(1));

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
  const [pastStores, setPastStores] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      setActive(sectionAt(window.innerHeight * 0.35));
      const stores = document.getElementById("get")?.getBoundingClientRect();
      setPastStores(!!stores && stores.bottom <= (bar.current?.offsetHeight ?? 0));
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

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const wide = window.matchMedia("(min-width: 64rem)");
    const onWide = () => wide.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <div
      ref={bar}
      className={`sticky top-0 z-50 border-b bg-paper/85 backdrop-blur-md transition-colors duration-200 ${
        scrolled || menuOpen ? "border-line" : "border-transparent"
      }`}
    >
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-8">
        <a href="#top" aria-label="SilenDot home" className="shrink-0">
          <Wordmark height={40} tagline="sm" />
        </a>
        <nav
          aria-label="Sections"
          className="hidden items-center gap-0.5 rounded-full bg-surface p-1 text-sm font-semibold whitespace-nowrap ring-1 ring-line lg:flex"
        >
          {LINKS.map((link) => {
            const isActive = active === link.href.slice(1);
            const privacy = link.href === "#privacy";
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors duration-200 xl:px-4 ${
                  isActive
                    ? privacy
                      ? "bg-brand-500 text-white"
                      : "bg-ink text-white"
                    : privacy
                      ? "text-brand-500 hover:bg-brand-50"
                      : "text-muted hover:bg-paper hover:text-ink"
                }`}
              >
                {privacy && <ShieldCheck aria-hidden="true" className="size-4" />}
                {link.label}
              </a>
            );
          })}
        </nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <Link
            to="/try"
            className="rounded-full px-2 py-2.5 text-[13px] font-bold whitespace-nowrap text-brand-500 transition-colors hover:bg-brand-50 max-sm:hidden sm:px-4 sm:text-sm"
          >
            Try the app
          </Link>
          <div
            inert={!pastStores}
            className={`flex transition-[opacity,visibility] duration-200 ${pastStores ? "visible opacity-100" : "invisible opacity-0"}`}
          >
            <a href="#get" className="lift rounded-full bg-ink px-3.5 py-2.5 max-[359px]:px-3 text-[13px] font-bold whitespace-nowrap text-white hover:bg-ink-soft sm:px-4 sm:text-sm">
              Get the app
            </a>
          </div>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((o) => !o)}
            className="grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-surface lg:hidden"
          >
            {menuOpen ? <X className="size-5.5" /> : <Menu className="size-5.5" />}
          </button>
        </div>
      </header>
      {menuOpen && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            tabIndex={-1}
            onClick={close}
            className="absolute inset-x-0 top-full h-[100dvh] bg-ink/25 lg:hidden"
          />
          <nav
            id="site-menu"
            aria-label="Sections"
            className="menu-drop absolute inset-x-0 top-full border-b border-line bg-paper shadow-[0_18px_30px_-18px_rgba(11,37,69,0.35)] lg:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-8">
              {LINKS.map((link) => {
                const isActive = active === link.href.slice(1);
                const privacy = link.href === "#privacy";
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={close}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex items-center gap-2 rounded-xl px-3 py-3 text-base font-semibold transition-colors ${
                        privacy ? "text-brand-500 hover:bg-brand-50" : isActive ? "bg-surface text-ink" : "text-ink hover:bg-surface"
                      }`}
                    >
                      {privacy && <ShieldCheck aria-hidden="true" className="size-4.5" />}
                      {link.label}
                    </a>
                  </li>
                );
              })}
              <li className="mt-2 border-t border-line pt-3 sm:hidden">
                <Link
                  to="/try"
                  onClick={close}
                  className="flex items-center justify-center rounded-full bg-brand-50 px-4 py-3 text-base font-bold text-brand-500 transition-colors hover:bg-brand-500 hover:text-white"
                >
                  Try the app
                </Link>
              </li>
            </ul>
          </nav>
        </>
      )}
      <div
        ref={progress}
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-linear-to-r from-brand-500 to-mint"
        style={{ scale: "0 1" }}
      />
    </div>
  );
}
