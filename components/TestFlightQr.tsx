import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { DownloadButton } from "@/components/DownloadButton";

/**
 * TestFlight invite: a QR to scan from a computer, plus a plain link.
 * On phones the QR is hidden and a normal button is shown instead.
 */
export function TestFlightQr({ url }: { url: string }) {
  return (
    <>
      <div className="sm:hidden">
        <DownloadButton className="bg-paper" />
      </div>

      <div className="hidden items-center gap-6 sm:flex">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-2xl border-[3px] border-ink bg-white p-2 shadow-[4px_4px_0_var(--color-ink)]"
        >
          <Image
            src="/images/testflight-qr.jpg"
            alt="QR code to join StrumMeng on TestFlight"
            width={432}
            height={432}
            sizes="136px"
            className="size-[8.5rem]"
          />
        </a>
        <div className="max-w-[15rem]">
          <p className="font-display text-lg leading-tight">Scan to join on TestFlight</p>
          <p className="mt-2 text-sm leading-relaxed text-ink/75">
            Point your iPhone or iPad camera at the code to install StrumMeng.
          </p>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4 hover:text-ink/70"
          >
            Open the invite link
            <ArrowUpRight aria-hidden size={15} />
          </a>
        </div>
      </div>
    </>
  );
}
