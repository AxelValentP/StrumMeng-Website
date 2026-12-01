import { site } from "@/lib/site";

/** Compact App Store link for the header, where the official badge would be too large. */
export function DownloadButton({ className = "bg-amber" }: { className?: string }) {
  return (
    <a href={site.appStoreUrl} target="_blank" rel="noopener noreferrer" className={`btn ${className}`}>
      Download
    </a>
  );
}
