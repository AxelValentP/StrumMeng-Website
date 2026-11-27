import type { Metadata } from "next";
import Link from "next/link";
import { DocPage } from "@/components/DocPage";
import { mailto, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support",
  description: `Help with ${site.name}: pairing your iPhone and iPad, strumming, and contact details.`,
};

const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: "What do I need to play?",
    a: (
      <p>
        An iPad running iPadOS 17 or later and an iPhone running iOS 17 or later, both with{" "}
        {site.name} installed and connected to the same Wi-Fi network.
      </p>
    ),
  },
  {
    q: "How do I pair my iPhone with my iPad?",
    a: (
      <ul>
        <li>Connect both devices to the same Wi-Fi network.</li>
        <li>Open {site.name} on your iPad and follow Meng to the pairing screen.</li>
        <li>Open {site.name} on your iPhone and type the pair code shown on the iPad.</li>
        <li>When asked, tap Allow so the app can use your local network.</li>
      </ul>
    ),
  },
  {
    q: "My iPhone can't find my iPad. What should I try?",
    a: (
      <ul>
        <li>Check that both devices are on the same Wi-Fi network (not a guest network).</li>
        <li>
          Make sure Local Network access is on for {site.name} on both devices: Settings ›
          Privacy &amp; Security › Local Network.
        </li>
        <li>Close {site.name} on both devices and open it again.</li>
        <li>Turn off VPN or Low Data Mode if they are on.</li>
      </ul>
    ),
  },
  {
    q: "How do I strum?",
    a: (
      <p>
        Hold your iPhone sideways like a guitar, then swipe across the strings on screen in
        time with the beat. You will feel a light tap with each strum. Each strum is judged as Perfect, Too Early or Miss.
      </p>
    ),
  },
  {
    q: "My strums feel late or early.",
    a: (
      <p>
        Try a slower tempo first, and use the Guidebook to practise counting beats. Keeping
        both devices close to your Wi-Fi router also helps keep the connection quick.
      </p>
    ),
  },
  {
    q: "Do I need a real guitar?",
    a: (
      <p>
        No. {site.name} teaches the rhythm of strumming using your iPhone as the strummer, so
        you can practise anywhere.
      </p>
    ),
  },
  {
    q: "How do I reset my progress?",
    a: (
      <p>
        Your results are stored only on your iPad. Deleting and reinstalling the app removes
        them.
      </p>
    ),
  },
];

export default function SupportPage() {
  return (
    <DocPage
      eyebrow="Help"
      title="Support"
      intro={
        <p>
          Stuck, found a bug, or have an idea? Email{" "}
          <a href={mailto} className="text-amber underline underline-offset-4">
            {site.email}
          </a>{" "}
          and we&apos;ll get back to you as soon as we can.
        </p>
      }
    >
      <h2 className="font-display text-2xl">Frequently asked questions</h2>
      <div className="prose-legal mt-6 divide-y-2 divide-ink/10">
        {faqs.map((f) => (
          <details key={f.q} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base text-ink [&::-webkit-details-marker]:hidden">
              {f.q}
              <span
                aria-hidden
                className="text-xl text-flame transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <div className="mt-3">{f.a}</div>
          </details>
        ))}
      </div>

      <div className="mt-10 rounded-xl bg-cream p-6">
        <h2 className="font-display text-lg">Still need help?</h2>
        <p className="mt-2 text-ink/80">
          Tell us your device models, iOS/iPadOS version and what happened. Screenshots help a
          lot.
        </p>
        <a href={mailto} className="btn mt-4 bg-amber">
          Email {site.email}
        </a>
        <p className="mt-6 text-sm text-ink/70">
          Read how we handle your data in our{" "}
          <Link href="/privacy" className="underline underline-offset-4">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </DocPage>
  );
}
