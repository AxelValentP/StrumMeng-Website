import Image from "next/image";
import { ArrowDown, ArrowUp, type LucideIcon } from "lucide-react";
import { ShotFader, type Shot } from "@/components/ShotFader";

/* ------------------------------------------------------------------ */
/* "How it works" as alternating rows: number + text on one side,     */
/* a real app screenshot in an iPad frame on the other.               */
/* ------------------------------------------------------------------ */

type Overlay = "iphone-pair" | "iphone-guitar";
type Chip = { label: string; className: string; icon?: LucideIcon };

type Step = {
  title: string;
  body: string;
  shots: Shot[];
  overlay?: Overlay;
  chips?: Chip[];
};

const chip = {
  amber: "border-amber/60 bg-amber/15 text-amber",
  teal: "border-teal/70 bg-teal/20 text-[#7fd0c8]",
  red: "border-[#e0554a]/70 bg-[#d23a2e]/20 text-[#ff8a7e]",
  cream: "border-cream/40 bg-cream/10 text-cream",
};

const steps: Step[] = [
  {
    title: "Pair your devices",
    body: "Open StrumMeng on both. Your iPad shows a six-digit code; type it on your iPhone over the same Wi-Fi and you're connected.",
    shots: [{ src: "/images/hiw-pair-ipad.webp", alt: "iPad Set Up Device screen showing a six-digit pairing code" }],
    overlay: "iphone-pair",
    chips: [
      { label: "Same Wi-Fi", className: chip.teal },
      { label: "6-digit code", className: chip.amber },
    ],
  },
  {
    title: "Choose a pattern",
    body: "Pick one of five core strumming patterns in Practice and set your BPM, or pick a song in Showtime and strum along to the music.",
    shots: [
      { src: "/images/hiw-choose-practice.webp", alt: "Practice screen with the Foundation Strum pattern, BPM control and past records", label: "Practice" },
      { src: "/images/hiw-choose-showtime.webp", alt: "Showtime song screen for Row, Row, Row Your Boat with its strumming patterns and chords", label: "Showtime" },
    ],
  },
  {
    title: "Listen",
    body: "Hear the pattern first and follow the down and up strokes as they light up, one beat at a time.",
    shots: [{ src: "/images/hiw-listen.webp", alt: "Syncopation Strum preview with down and up strokes on a beat timeline" }],
    chips: [
      { label: "Down", className: chip.red, icon: ArrowDown },
      { label: "Up", className: chip.teal, icon: ArrowUp },
    ],
  },
  {
    title: "Play",
    body: "Use your iPhone as a swipe controller. Hold it sideways and strum across the strings while following the visual guidance on your iPad.",
    shots: [{ src: "/images/hiw-play.webp", alt: "Strokes scrolling toward the hit circle while playing Syncopation Strum" }],
    overlay: "iphone-guitar",
  },
  {
    title: "Get feedback",
    body: "Find out whether each strum was Perfect, Too Early or Missed. Get Meng's verdict, watch a replay, then pick your next tempo.",
    shots: [
      { src: "/images/hiw-feedback-summary.webp", alt: "Summary screen: 96% accuracy, 58 perfect, 1 too early, 2 misses, rated Purrfect", label: "Summary" },
      { src: "/images/hiw-feedback-replay.webp", alt: "Meng introducing a replay of how you played", label: "Replay" },
      { src: "/images/hiw-feedback-tempo.webp", alt: "Meng suggesting to push up to 90 BPM or keep 80 BPM", label: "Next tempo" },
    ],
    chips: [
      { label: "Perfect", className: chip.teal },
      { label: "Too Early", className: chip.amber },
      { label: "Missed", className: chip.red },
    ],
  },
];

function PhoneOverlay({ kind }: { kind: Overlay }) {
  if (kind === "iphone-pair") {
    return (
      <div className="absolute bottom-0 right-[1%] w-[24%] rotate-[4deg] rounded-[1.4rem] border-[3px] border-ink bg-[#151515] p-[4px] shadow-[5px_5px_0_var(--color-ink)]">
        <Image
          src="/images/hiw-pair-iphone.webp"
          alt="iPhone Pair Device keypad with the same code entered"
          width={644}
          height={1400}
          sizes="160px"
          className="h-auto w-full rounded-[1.1rem]"
        />
      </div>
    );
  }
  return (
    <div className="absolute bottom-0 -right-[1%] w-[50%] rotate-[-4deg] rounded-[1.2rem] border-[3px] border-ink bg-[#151515] p-[5px] shadow-[5px_5px_0_var(--color-ink)]">
      <Image
        src="/images/companion-guitar.webp"
        alt="iPhone held sideways as a guitar strum pad"
        width={1400}
        height={644}
        sizes="320px"
        className="h-auto w-full rounded-[0.9rem]"
      />
    </div>
  );
}

export function HowItWorksSteps() {
  return (
    <ol className="grid gap-24 md:gap-32">
      {steps.map((s, i) => {
        const flip = i % 2 === 1;
        return (
          <li key={s.title} className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className={flip ? "lg:order-2" : ""}>
              <p
                aria-hidden
                className="font-display text-7xl leading-none text-amber [text-shadow:4px_4px_0_var(--color-ink)] sm:text-8xl"
              >
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-5 font-display text-2xl leading-tight sm:text-3xl">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-cream/75">{s.body}</p>
              {s.chips && (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.chips.map((c) => (
                    <li key={c.label} className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3.5 py-1 font-mono text-sm ${c.className}`}>
                      {c.icon && <c.icon aria-hidden size={14} strokeWidth={2.75} />}
                      {c.label}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className={`relative ${s.overlay ? "pb-[10%] pr-[5%]" : ""} ${flip ? "lg:order-1" : ""}`}>
              <ShotFader shots={s.shots} />
              {s.overlay && <PhoneOverlay kind={s.overlay} />}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
