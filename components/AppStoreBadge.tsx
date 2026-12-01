import Image from "next/image";
import { site } from "@/lib/site";

/**
 * Apple's official badge. Use the artwork as is: no recolouring, effects or animation.
 * https://developer.apple.com/app-store/marketing/guidelines/
 */
export function AppStoreBadge({ className = "h-14" }: { className?: string }) {
  return (
    <a href={site.appStoreUrl} target="_blank" rel="noopener noreferrer" className="inline-block rounded-lg">
      <Image
        src="/images/app-store-badge.svg"
        alt="Download on the App Store"
        width={120}
        height={40}
        className={`w-auto ${className}`}
      />
    </a>
  );
}
