import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import { DownloadButton } from "@/components/DownloadButton";
import { DuoScene } from "@/components/DeviceFrame";
import { HowItWorksSteps } from "@/components/HowItWorksSteps";
import { TestFlightQr } from "@/components/TestFlightQr";
import { mailto, site } from "@/lib/site";

const setup = [
  { title: "An iPad", body: "Your stage. It shows the patterns, plays the songs and gives you feedback." },
  { title: "An iPhone", body: "Your guitar. Hold it sideways and swipe across the strings to strum." },
  { title: "The same Wi-Fi", body: "Both devices on one network, so they can find each other and pair." },
];

const trust = ["Free to use", "No account needed", "iPadOS & iOS 17+"];

function Eyebrow({ children, className = "text-amber" }: { children: React.ReactNode; className?: string }) {
  return <p className={`font-mono text-xs uppercase tracking-[0.25em] ${className}`}>{children}</p>;
}

function Tag({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`absolute z-10 rounded-lg border-[3px] border-ink px-3 py-1 font-display text-sm shadow-[3px_3px_0_var(--color-ink)] ${className}`}
    >
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="planks overflow-hidden border-b-[3px] border-ink">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 md:pt-20 lg:grid-cols-[1.05fr_1fr] lg:pb-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-teal/40 bg-teal/15 px-3 py-1 font-mono text-xs text-[#7fd0c8]">
              <span className="size-1.5 rounded-full bg-[#7fd0c8]" />
              For iPad + iPhone
            </span>
            <h1 className="mt-6 font-display text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4.2rem]">
              Find your rhythm
              <br />
              <span className="text-amber">with Meng.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/80">
              Already know your guitar chords but still struggle to keep your strumming in time?
              Meet StrumMeng, your friendly strumming practice companion for a steadier sense of
              rhythm.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <DownloadButton />
              <Link
                href="#how"
                className="group inline-flex items-center gap-2 rounded-full px-2 py-2 font-mono text-sm text-cream/80 transition-colors hover:text-amber"
              >
                See how it works
                <ArrowDown aria-hidden size={16} className="transition-transform group-hover:translate-y-0.5" />
              </Link>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm text-cream/65">
              {trust.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check aria-hidden size={16} strokeWidth={3} className="text-amber" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <DuoScene
              src="/images/app-home.webp"
              alt="StrumMeng home screen on iPad: Meng the cat playing guitar next to Practice, Showtime and Settings buttons"
              preload
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mt-4 font-display text-3xl leading-tight sm:text-[2.6rem]">Two devices, one rhythm.</h2>
            <p className="mt-4 text-lg leading-relaxed text-cream/75">
              Use StrumMeng on your iPad and pair your iPhone as a swipe controller. No need to worry
              about chord shapes. Focus on what matters: finding your rhythm!
            </p>
          </div>
          <div className="mt-20">
            <HowItWorksSteps />
          </div>
        </div>
      </section>

      {/* Getting started */}
      <section className="bg-paper text-ink">
        <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 py-20 md:py-28 lg:grid-cols-[1.1fr_1fr]">
          <div className="relative order-last lg:order-first">
            <DuoScene
              src="/images/app-intro.webp"
              alt="StrumMeng on iPad: Meng says “Let’s pair your iPhone with this iPad before we start strumming!”"
            />
            <Tag className="-left-2 -top-4 -rotate-6 bg-amber">iPadOS 17+</Tag>
            <Tag className="-bottom-5 right-[8%] rotate-3 bg-teal text-paper">iOS 17+</Tag>
          </div>

          <div>
            <h2 className="font-display text-3xl leading-tight sm:text-[2.6rem]">
              Two devices.
              <br />
              <span className="text-flame">That&apos;s the whole kit.</span>
            </h2>

            <ol className="mt-10 border-t-2 border-ink">
              {setup.map((item, i) => (
                <li key={item.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b-2 border-ink/15 py-5">
                  <span className="font-mono text-sm text-flame">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-lg">{item.title}</h3>
                    <p className="mt-1 leading-relaxed text-ink/70">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-6 font-mono text-sm text-ink/70">
              Free, no account needed.{" "}
              <Link href="/support" className="whitespace-nowrap underline underline-offset-4 hover:text-flame">
                Pairing help <ArrowRight aria-hidden size={14} className="inline" />
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20 pt-28 md:pb-28 md:pt-36">
        <div className="relative mx-auto max-w-5xl rounded-[2rem] border-[3px] border-ink bg-amber text-ink shadow-[8px_8px_0_var(--color-ink)]">
          <div className="grid items-end md:grid-cols-[1fr_1.25fr]">
            {/* The artwork is cropped on its left and bottom, so it sits flush in the card's bottom-left corner. */}
            <div className="relative hidden h-full md:block">
              <Image
                src="/images/fb-nice.webp"
                alt="Meng giving a thumbs up with his guitar"
                width={568}
                height={613}
                sizes="440px"
                className="absolute bottom-0 left-0 w-[105%] max-w-[440px] [clip-path:inset(-50%_-50%_0_0_round_0_0_0_calc(2rem-3px))]"
              />
            </div>
            <div className="p-8 sm:p-12">
              <h2 className="font-display text-3xl leading-tight sm:text-[2.6rem]">Ready to make every strum count?</h2>
              <p className="mt-4 max-w-md text-lg text-ink/80">
                Get your purrfect rhythm with StrumMeng!
              </p>
              <div className="mt-8">
                {site.appStoreUrl || !site.testFlightUrl ? (
                  <DownloadButton className="bg-paper" />
                ) : (
                  <TestFlightQr url={site.testFlightUrl} />
                )}
              </div>
              <p className="mt-8 font-mono text-sm text-ink/75">
                Questions?{" "}
                <a href={mailto} className="underline underline-offset-4 hover:text-ink">
                  {site.email}
                </a>{" "}
                ·{" "}
                <Link href="/support" className="underline underline-offset-4 hover:text-ink">
                  Support & FAQ
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
