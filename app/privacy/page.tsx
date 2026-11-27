import type { Metadata } from "next";
import { DocPage } from "@/components/DocPage";
import { mailto, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} handles your data: no account, no tracking, everything stays on your devices.`,
};

const summary = [
  { label: "No account", body: "You never sign up or log in." },
  { label: "On your device", body: "Progress is saved only on your iPad." },
  { label: "Local only", body: "iPhone and iPad talk over your own Wi-Fi." },
  { label: "No tracking", body: "No analytics, no ads, no third-party SDKs." },
];

export default function PrivacyPage() {
  return (
    <DocPage
      eyebrow="Legal"
      title="Privacy Policy"
      intro={
        <p>
          Last updated: {site.privacyLastUpdated}. This policy applies to the {site.name} app
          for iPad and iPhone.
        </p>
      }
    >
      <ul className="grid gap-3 sm:grid-cols-2">
        {summary.map((s) => (
          <li key={s.label} className="rounded-xl border-2 border-ink/15 bg-cream p-4">
            <p className="font-display text-sm text-flame">{s.label}</p>
            <p className="mt-1 text-sm text-ink/80">{s.body}</p>
          </li>
        ))}
      </ul>

      <div className="prose-legal">
        <h2>1. Information we collect</h2>
        <p>
          {site.name} does not collect personal information. There is no account, no sign-in,
          and we do not run any servers that receive data from the app. We cannot see who you
          are, how you play, or what you save.
        </p>

        <h2>2. Data stored on your device</h2>
        <p>To make the app work, some data is saved locally on your device only:</p>
        <ul>
          <li>
            <strong>Practice and Showtime results</strong> on your iPad: the pattern or song,
            tempo (BPM), accuracy, the count of Perfect, Too Early and Missed strums, the date,
            and the timing of your strums so you can watch a replay.
          </li>
          <li>
            <strong>Settings</strong>, such as music and sound-effect volume, and whether you
            have already seen the tutorials.
          </li>
        </ul>
        <p>
          This data is not sent to us or to anyone else. It may be included in your own device
          backups (for example iCloud Backup), which Apple handles under its own privacy policy.
        </p>

        <h2>3. Local network connection</h2>
        <p>
          {site.name} connects your iPhone to your iPad over your local Wi-Fi network so your
          iPhone can act as the strumming controller. For this, iOS asks for{" "}
          <strong>Local Network</strong> permission. The devices find each other with Bonjour
          and pair using a short code shown on the iPad.
        </p>
        <p>
          Only game data travels between your two devices, such as strum timing and connection
          status. It stays on your local network and is never sent to the internet or to us.
        </p>

        <h2>4. Motion and touch on iPhone</h2>
        <p>
          While you use the strum pad, the app reads your swipes and the iPhone&apos;s motion
          sensor (which way the phone is held) to detect strums. This is processed in real time
          on the device and is not stored or shared.
        </p>

        <h2>5. Permissions</h2>
        <ul>
          <li>
            <strong>Local Network</strong>: to pair and connect your iPhone and iPad. You can
            turn it off in Settings › Privacy &amp; Security › Local Network, but the iPhone
            controller will not work without it.
          </li>
        </ul>
        <p>
          {site.name} does not use your microphone, camera, location, contacts or photos.
        </p>

        <h2>6. Sharing and selling data</h2>
        <p>We do not sell, rent, or share any of your information, because we do not have it.</p>

        <h2>7. Third-party services</h2>
        <p>
          The app contains no third-party analytics, advertising, or tracking SDKs. Apple may
          collect crash reports and usage statistics if you have chosen to share them with app
          developers in your device settings. That data is handled under{" "}
          <a href="https://www.apple.com/legal/privacy/" rel="noopener noreferrer">
            Apple&apos;s Privacy Policy
          </a>
          .
        </p>

        <h2>8. Analytics, tracking and advertising</h2>
        <p>
          {site.name} has no ads, does not track you across apps or websites, and does not use
          analytics.
        </p>

        <h2>9. Data retention and deletion</h2>
        <p>
          Your results and settings stay on your device until you delete them. Deleting the app
          removes all of its data from that device.
        </p>

        <h2>10. Security</h2>
        <p>
          Your data is protected by the security features of iPadOS and iOS. Because nothing is
          sent to a server, there is no online copy of your data that could be exposed.
        </p>

        <h2>11. Children&apos;s privacy</h2>
        <p>
          {site.name} is suitable for all ages. We do not knowingly collect personal information
          from anyone, including children under 13, because the app does not collect personal
          information at all.
        </p>

        <h2>12. Changes to this policy</h2>
        <p>
          If we change this policy, we will update this page and the &quot;Last updated&quot;
          date above. If a future version of the app starts collecting data, we will explain it
          here before that version is released.
        </p>

        <h2>13. Contact us</h2>
        <p>
          Questions about this policy or your privacy? Email us at{" "}
          <a href={mailto}>{site.email}</a>.
        </p>
      </div>
    </DocPage>
  );
}
