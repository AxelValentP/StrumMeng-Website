import Image from "next/image";
import Link from "next/link";
import { mailto, site } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/support", label: "Support" },
  { href: "/privacy", label: "Privacy Policy" },
];

export function SiteFooter() {
  return (
    <footer className="planks border-t-[3px] border-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Image src="/images/app-icon.png" alt="" width={32} height={32} className="rounded-[8px] border-2 border-ink" />
          <div>
            <p className="font-display text-base">
              <span className="text-teal">Strum</span>
              <span className="text-flame">Meng</span>
            </p>
            <p className="font-mono text-xs text-cream/55">
              © {site.year} {site.developer}. All rights reserved.
            </p>
          </div>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-cream/70 transition-colors hover:text-amber">
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={mailto} className="text-cream/70 transition-colors hover:text-amber">
              {site.email}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
