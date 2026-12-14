import appIcon from "@/assets/brand/silendot-app-icon.svg";
import logo from "@/assets/brand/silendot-logo.svg?inline";
import logoOnDark from "@/assets/brand/silendot-logo-on-dark.svg";
import logoNoTagline from "@/assets/brand/silendot-logo-no-tagline.svg?inline";
import logoNoTaglineOnDark from "@/assets/brand/silendot-logo-no-tagline-on-dark.svg";

const LOGO = { width: 1372.09, height: 314.4 };
const LOGO_NO_TAGLINE = { width: 1242.87, height: 200.81 };

function LogoImage({
  height,
  tagline,
  onDark,
  alt,
  className = "",
}: {
  height: number;
  tagline: boolean;
  onDark: boolean;
  alt: string;
  className?: string;
}) {
  const box = tagline ? LOGO : LOGO_NO_TAGLINE;
  const src = tagline ? (onDark ? logoOnDark : logo) : onDark ? logoNoTaglineOnDark : logoNoTagline;
  return (
    <img
      src={src}
      alt={alt}
      width={(height * box.width) / box.height}
      height={height}
      draggable={false}
      className={`max-w-none shrink-0 ${className}`}
    />
  );
}

export function BrandIcon({ size = 56, className = "" }: { size?: number; className?: string }) {
  return (
    <img
      src={appIcon}
      alt=""
      width={size}
      height={size}
      draggable={false}
      className={`shrink-0 ${className}`}
      style={{ borderRadius: size * (230 / 1024) }}
    />
  );
}

export function Wordmark({
  height = 28,
  tagline = false,
  onDark = false,
  decorative = false,
  className = "",
}: {
  height?: number;
  tagline?: boolean | "sm";
  onDark?: boolean;
  decorative?: boolean;
  className?: string;
}) {
  const alt = decorative ? "" : "SilenDot";
  if (tagline === "sm") {
    const compact = height * 0.56;
    return (
      <span className={`inline-flex items-center ${className}`}>
        <LogoImage height={compact} tagline={false} onDark={onDark} alt={alt} className="sm:hidden" />
        <LogoImage height={height} tagline onDark={onDark} alt={alt} className="hidden sm:block" />
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center ${className}`}>
      <LogoImage height={height} tagline={tagline} onDark={onDark} alt={alt} />
    </span>
  );
}
