import { siFacebook, siInstagram, siThreads, siX, siYoutube } from "simple-icons";
import { SOCIAL_LINKS } from "@/shared/config/links";

const LINKEDIN_PATH =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

const ITEMS = [
  { name: "Instagram", url: SOCIAL_LINKS.instagram, path: siInstagram.path },
  { name: "X", url: SOCIAL_LINKS.x, path: siX.path },
  { name: "LinkedIn", url: SOCIAL_LINKS.linkedin, path: LINKEDIN_PATH },
  { name: "Facebook", url: SOCIAL_LINKS.facebook, path: siFacebook.path },
  { name: "Threads", url: SOCIAL_LINKS.threads, path: siThreads.path },
  { name: "YouTube", url: SOCIAL_LINKS.youtube, path: siYoutube.path },
];

export function SocialLinks() {
  return (
    <ul aria-label="SilenDot on social media" className="flex flex-wrap gap-2">
      {ITEMS.map((item) => (
        <li key={item.name}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`SilenDot on ${item.name}`}
            title={item.name}
            className="grid size-9 place-items-center rounded-full border border-ink/10 text-muted transition-colors hover:border-ink/25 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="currentColor">
              <path d={item.path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
