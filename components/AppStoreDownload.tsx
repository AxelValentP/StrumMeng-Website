import Image from "next/image";
import { AppStoreBadge } from "@/components/AppStoreBadge";

/** App Store badge with a QR code to scan from a computer. On phones only the badge is shown. */
export function AppStoreDownload() {
  return (
    <div className="flex items-center gap-6">
      <div className="hidden shrink-0 rounded-2xl border-[3px] border-ink bg-white p-2 shadow-[4px_4px_0_var(--color-ink)] sm:block">
        <Image
          src="/images/app-store-qr.jpg"
          alt="QR code to download StrumMeng on the App Store"
          width={400}
          height={400}
          sizes="136px"
          className="size-[8.5rem]"
        />
      </div>
      <div className="max-w-[16rem]">
        <p className="font-display text-lg leading-tight">Now on the App Store</p>
        <p className="mt-2 hidden text-sm leading-relaxed text-ink/75 sm:block">
          Scan the code with your iPhone and iPad. StrumMeng needs to be on both.
        </p>
        <div className="mt-4">
          <AppStoreBadge className="h-12" />
        </div>
      </div>
    </div>
  );
}
