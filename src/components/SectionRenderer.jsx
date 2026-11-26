// Builds the page from the validated sections list. Each section is isolated in an error boundary:
// a crash in one section never takes down the site. Hidden sections render nothing (no gaps).
import { h, Fragment } from "../app/jsx.js";
import { H } from "../vendor/vendor.js";
import { debug } from "../utils/debug.js";
import { AdvertisementSlot } from "./AdvertisementSlot.jsx";

class SectionBoundary extends H.Component {
  constructor(p) { super(p); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(err) { debug.add("error", `section:${this.props.id}`, `crashed: ${err && err.message}`); }
  render() {
    if (!this.state.failed) return this.props.children;
    return this.props.showDetails ? h("div", { className: "kz-section-error" }, `Section "${this.props.id}" failed to render. See the debug panel.`) : null;
  }
}

export function SectionRenderer({ sections, registry, runtime, showDetails }) {
  const out = [];
  sections.forEach((section) => {
    const Component = registry[section.type];
    if (!Component) {
      debug.add("warn", `section:${section.id}`, `unknown type "${section.type}"`);
      if (showDetails) out.push(h("div", { key: section.id, className: "kz-section-error" }, `Section "${section.id}" has unknown type "${section.type}".`));
      return;
    }
    out.push(h(AdvertisementSlot, { key: `ad-before-${section.id}`, placement: `before:${section.id}`, className: "kz-ad-slot--between" }));
    out.push(h("div", { key: section.id, "data-section-id": section.id, "data-section-type": section.type, id: `section-${section.id}` },
      h(SectionBoundary, { id: section.id, showDetails }, h(H.Suspense, { fallback: h("div", { className: "kz-section-loading", "aria-hidden": "true" }) }, h(Component, { section, runtime })))));
    out.push(h(AdvertisementSlot, { key: `ad-after-${section.id}`, placement: `after:${section.id}`, className: "kz-ad-slot--between" }));
  });
  return h(Fragment, null, out);
}
