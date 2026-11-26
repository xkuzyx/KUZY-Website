// Brand icon bank, drawn in the SAME outline style as the other site icons (24px grid, 2px rounded stroke, currentColor),
// so they follow the theme/glow instead of showing the brands' own colors.
// Use the name in config/links.config.js  ->  icon: "youtube"
import { xe } from "./icons.js";

const P = (d, extra) => ["path", { d, key: d.slice(0, 12) + (extra || ""), ...(extra ? { transform: extra } : {}) }];
const mk = (name, nodes) => xe(name, nodes);

export const BRAND_ICONS = {
  youtube: mk("youtube", [P("M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"), P("m10 15 5-3-5-3z")]),
  // chat bubble with a small phone handset inside
  whatsapp: mk("whatsapp", [P("M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"),
    P("M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z", "translate(7.4 7.2) scale(0.4)")]),
  "tiktok-logo": mk("tiktok-logo", [P("M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5")]),
  x: mk("x-logo", [P("M4 4l11.733 16h4.267l-11.733 -16z"), P("M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772")]),
  facebook: mk("facebook", [P("M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z")]),
  twitch: mk("twitch", [P("M21 2H3v16h5v4l4-4h5l4-4V2z"), P("M11 11V7"), P("M16 11V7")]),
};
