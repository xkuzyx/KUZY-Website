// Original "My Life" collage + lightbox (src/legacy/mylife.js). Photos come from config/mylife.config.js.
import { h } from "../app/jsx.js";
import { tT as LegacyMyLife } from "../legacy/mylife.js";
import { TextOverride } from "../app/i18n.js";

export function MyLifeSection({ section }) {
  return h(TextOverride, { overrides: { myLifeTitle: section.title, myLifeDescription: section.description } }, h(LegacyMyLife));
}
