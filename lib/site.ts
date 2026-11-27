/** Shared facts used across the site. Change them here, not in each page. */
export const site = {
  name: "StrumMeng",
  tagline: "Find your rhythm with Meng.",
  description:
    "StrumMeng is a friendly strumming practice companion for beginner guitarists. Practice strumming patterns on your iPad, strum with your iPhone as a swipe controller and get instant feedback on your timing.",
  email: "strummeng@gmail.com",
  developer: "StrumMeng",
  /** Public TestFlight link. Used until `appStoreUrl` is set. */
  testFlightUrl: "https://testflight.apple.com/join/VceGx1Mr" as string | null,
  /** Set this to the App Store link once the app is live. */
  appStoreUrl: null as string | null,
  privacyLastUpdated: "November 26, 2026",
  year: 2026,
};

export const mailto = `mailto:${site.email}`;
