import facebook from "@/assets/social/facebook.svg";
import instagram from "@/assets/social/instagram.png";
import linkedin from "@/assets/social/linkedin.png";
import threads from "@/assets/social/threads.svg";
import x from "@/assets/social/x.svg";
import youtube from "@/assets/social/youtube.svg";
import { SOCIAL_LINKS } from "@/shared/config/links";

const HEIGHT = 29;

const ITEMS = [
  { name: "Instagram", url: SOCIAL_LINKS.instagram, src: instagram, ratio: 1 },
  { name: "X", url: SOCIAL_LINKS.x, src: x, ratio: 1200 / 1227 },
  { name: "LinkedIn", url: SOCIAL_LINKS.linkedin, src: linkedin, ratio: 144 / 122 },
  { name: "Facebook", url: SOCIAL_LINKS.facebook, src: facebook, ratio: 1 },
  { name: "Threads", url: SOCIAL_LINKS.threads, src: threads, ratio: 976.98 / 1082 },
  { name: "YouTube", url: SOCIAL_LINKS.youtube, src: youtube, ratio: 396 / 277.4024 },
];

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul aria-label="SilenDot on social media" className={`-m-1.5 flex flex-wrap items-center gap-1 ${className}`}>
      {ITEMS.map((item) => (
        <li key={item.name}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            title={item.name}
            className="block rounded-lg p-1.5 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ink"
          >
            <img
              src={item.src}
              alt={`SilenDot on ${item.name}`}
              width={Math.round(HEIGHT * item.ratio)}
              height={HEIGHT}
              draggable={false}
              className="block max-w-none"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
