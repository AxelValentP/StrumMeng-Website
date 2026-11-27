import Image from "next/image";

/** A landscape iPad frame around an app screenshot. */
export function IPadFrame({
  src,
  alt,
  preload = false,
}: {
  src: string;
  alt: string;
  preload?: boolean;
}) {
  return (
    <div className="rounded-[2rem] border-[3px] border-ink bg-[#151515] p-3 shadow-[8px_8px_0_var(--color-ink)] sm:p-4">
      <Image
        src={src}
        alt={alt}
        width={2064}
        height={1548}
        preload={preload}
        sizes="(min-width: 1024px) 640px, 92vw"
        className="h-auto w-full rounded-[1.1rem]"
      />
    </div>
  );
}

/**
 * iPhone held sideways like a guitar, showing the real strum pad from the app.
 * In the app the iPhone screen is the guitar body: swipe across the strings to strum.
 */
export function IPhoneGuitar({ className = "" }: { className?: string }) {
  return (
    <div
      className={`rounded-[1.6rem] border-[3px] border-ink bg-[#151515] p-[6px] shadow-[6px_6px_0_var(--color-ink)] ${className}`}
    >
      <Image
        src="/images/companion-guitar.webp"
        alt="iPhone held sideways showing StrumMeng's guitar strum pad"
        width={1400}
        height={644}
        sizes="(min-width: 1024px) 420px, 60vw"
        className="h-auto w-full rounded-[1.2rem]"
      />
    </div>
  );
}

/** iPad with the iPhone guitar held in front of it, like the in-app illustration. */
export function DuoScene({ src, alt, preload = false }: { src: string; alt: string; preload?: boolean }) {
  return (
    <div className="relative pb-[18%] pr-[6%]">
      <div className="-rotate-[3deg]">
        <IPadFrame src={src} alt={alt} preload={preload} />
      </div>
      <IPhoneGuitar className="absolute bottom-0 right-0 w-[52%] rotate-[3deg]" />
    </div>
  );
}
