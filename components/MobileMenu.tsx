"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

/** Burger menu for phones. The links are passed in so the header keeps one nav list. */
export function MobileMenu({
  nav,
  children,
}: {
  nav: { href: string; label: string }[];
  /** Shown at the bottom of the panel, e.g. the download button. */
  children?: React.ReactNode;
}) {
  const pathname = usePathname();
  // Remember which page the menu was opened on, so it closes by itself when the page changes.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (value: boolean) => setOpenOn(value ? pathname : null);

  // Close on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="sm:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
        className="grid size-10 place-items-center rounded-xl border-2 border-cream/20 text-cream transition-colors hover:bg-cream/10"
      >
        {open ? <X aria-hidden size={20} /> : <Menu aria-hidden size={20} />}
      </button>

      {open && (
        <>
          {/* Tap outside to close */}
          <div className="fixed inset-0 top-16 bg-night/60" onClick={() => setOpen(false)} aria-hidden />
          <div id="mobile-menu" className="absolute inset-x-0 top-16 border-b-[3px] border-ink bg-wood px-5 pb-6 pt-2">
            <nav aria-label="Main">
              <ul>
                {nav.map((item) => (
                  <li key={item.href} className="border-b border-cream/10">
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block py-4 font-display text-lg text-cream transition-colors hover:text-amber"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            {children && <div className="mt-6">{children}</div>}
          </div>
        </>
      )}
    </div>
  );
}
