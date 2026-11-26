// Original contact form (src/legacy/contact.js) -> POST /api/contact via assets/contact-client.js. Email shown comes from links.config.js.
import { h } from "../app/jsx.js";
import { sT as LegacyContact } from "../legacy/contact.js";
import { TextOverride } from "../app/i18n.js";

export function ContactSection({ section }) {
  return h(TextOverride, { overrides: { contactTitle: section.title, contactDescription: section.description } }, h(LegacyContact));
}
