import { site } from "@/lib/site";

/**
 * Links to the App Store once `site.appStoreUrl` is set, otherwise to TestFlight,
 * otherwise shows a "coming soon" label.
 * When the app is live, consider swapping this for Apple's official badge:
 * https://developer.apple.com/app-store/marketing/guidelines/
 */
export function DownloadButton({ className = "bg-amber", short = false }: { className?: string; short?: boolean }) {
  if (site.appStoreUrl) {
    return (
      <a href={site.appStoreUrl} className={`btn ${className}`}>
        {short ? "Download" : "Get it on the App Store"}
      </a>
    );
  }
  if (site.testFlightUrl) {
    return (
      <a href={site.testFlightUrl} target="_blank" rel="noopener noreferrer" className={`btn ${className}`}>
        {short ? "Try TestFlight" : "Try it on TestFlight"}
      </a>
    );
  }
  return (
    <span className={`btn cursor-default hover:transform-none hover:shadow-[0_5px_0_var(--color-ink)] ${className}`}>
      {short ? "Coming soon" : "Coming soon to the App Store"}
    </span>
  );
}
