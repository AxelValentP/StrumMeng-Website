import Image from "next/image";
import Link from "next/link";
import { AppStoreBadge } from "@/components/AppStoreBadge";
import { DownloadButton } from "@/components/DownloadButton";
import { MobileMenu } from "@/components/MobileMenu";
import { site } from "@/lib/site";

const nav = [
  { href: "/#how", label: "How it works" },
  { href: "/support", label: "Support" },
  { href: "/privacy", label: "Privacy" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-cream/10 bg-night/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} home`}>
          <Image
            src="/images/app-icon.png"
            alt=""
            width={36}
            height={36}
            className="rounded-[9px] border-2 border-ink"
          />
          <span className="font-display text-lg tracking-wide">
            <span className="text-teal">Strum</span>
            <span className="text-flame">Meng</span>
          </span>
        </Link>
        <nav aria-label="Main" className="ml-auto hidden sm:block">
          <ul className="flex items-center gap-1 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-full px-3 py-2 font-mono text-cream/75 transition-colors hover:bg-cream/10 hover:text-cream"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden lg:block">
          <DownloadButton className="bg-amber px-4 py-1.5 text-sm" />
        </div>
        <MobileMenu nav={nav}>
          <AppStoreBadge />
        </MobileMenu>
      </div>
    </header>
  );
}
