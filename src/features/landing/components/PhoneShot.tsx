import { useTilt } from "@/shared/motion";

export function PhoneShot({ src, alt, caption, className = "" }: { src: string; alt: string; caption?: string; className?: string }) {
  const tilt = useTilt<HTMLDivElement>(8);
  return (
    <figure className={`mx-auto w-full max-w-[15rem] ${className}`}>
      <div
        ref={tilt}
        className="tilt relative rounded-[2.2rem] bg-[#1b1d21] p-2 shadow-[0_30px_60px_-30px_rgba(11,37,69,0.6)] ring-1 ring-[#4a4f57]"
      >
        <span aria-hidden="true" className="absolute top-4 left-1/2 z-10 size-2.5 -translate-x-1/2 rounded-full bg-[#0a0b0d] ring-1 ring-[#2a2d33]" />
        <span aria-hidden="true" className="absolute top-24 -right-[3px] h-12 w-[3px] rounded-r bg-[#3a3f47]" />
        <img
          src={`${import.meta.env.BASE_URL}screens/${src}.webp`}
          alt={alt}
          width={540}
          height={1200}
          loading="lazy"
          className="block h-auto w-full rounded-[1.7rem]"
        />
      </div>
      {caption && <figcaption className="mt-4 text-center text-sm font-semibold text-muted">{caption}</figcaption>}
    </figure>
  );
}
