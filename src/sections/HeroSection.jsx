// Original hero (scroll-scrubbed video, logo, stats, news banner). Recovered code lives in src/legacy/hero.js.
// Video, poster and logo paths come from site.config.js -> assets.
import { h, Fragment } from "../app/jsx.js";
import { q3 as LegacyHero } from "../legacy/hero.js";
import { AdvertisementSlot } from "../components/AdvertisementSlot.jsx";

export function HeroSection({ section }) {
  return h(Fragment, null, h(LegacyHero, { content: section && section.content }), h(AdvertisementSlot, { placement: "hero", className: "kz-ad-slot--hero" }));
}
