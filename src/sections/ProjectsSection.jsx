// Projects / link hubs. Cards come from config/links.config.js -> projects (+ featured card).
// Rewritten from the compiled original; markup, classes and animations are the same for desktop and mobile.
import { h } from "../app/jsx.js";
import { H, ft } from "../vendor/vendor.js";
import { useLanguage, useIsMobile, TextOverride } from "../app/i18n.js";
import { Vi } from "../legacy/cosmos.js";
import { Er, A3, T3, O3, Uf, x3, Hf, J1, ha } from "../legacy/icons.js";
import { X3, K3, Z3, Q3 } from "../legacy/projects.js";
import { useAds, withInlineAds, InlineAdCard } from "../components/AdvertisementSlot.jsx";
import { safeUrl } from "../core/ads.mjs";

const EASE = [0.22, 1, 0.36, 1];
import { BRAND_ICONS } from "../legacy/brandIcons.js";
const ICONS = { ...BRAND_ICONS, tiktok: A3, discord: T3, valhalla: O3, news: Uf, instagram: x3, telegram: Hf, mail: J1, sparkles: Er, link: ha };

function ProjectsInner({ section, runtime }) {
  const { t, language } = useLanguage();
  const isMobile = useIsMobile();
  const ads = useAds("inline:" + section.id);
  const featured = (runtime.links || {}).featured;
  const projects = ((runtime.links || {}).projects || []).filter((p) => p && p.enabled !== false && Array.isArray(p.actions)).map((p) => {
    const Icon = ICONS[p.icon] || ha;
    const actions = p.actions.filter((a) => a && safeUrl(a.url));
    const eyebrow = (p.eyebrow && typeof p.eyebrow === "object" ? p.eyebrow[language] : p.eyebrow) || (p.eyebrowKey && t[p.eyebrowKey]) || "";
    return { name: p.name, icon: h(Icon, { className: "h-6 w-6" }), eyebrow, actions };
  }).filter((p) => p.actions.length);

  const header = isMobile
    ? h(ft.div, { initial: { opacity: 0, y: 22, scale: 0.985 }, whileInView: { opacity: 1, y: 0, scale: 1 }, viewport: { once: true, amount: 0.16 }, transition: { duration: 0.44, ease: EASE }, className: "mobile-reveal mb-14 text-center" },
        h("div", { className: "mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2" }, h(Er, { className: "h-[15px] w-[15px] text-white" }), h("span", { className: "font-mono text-xs uppercase tracking-[0.14em] text-white/48" }, t.portfolio)),
        h("h2", { className: "mb-4 text-[clamp(2rem,5vw,3.5rem)] text-white" }, t.projectsTitle), h("p", { className: "mx-auto max-w-2xl text-white/62" }, t.projectsDescription))
    : h(ft.div, { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 }, className: "mb-14 text-center" },
        h(ft.div, { initial: { scale: 0.9, opacity: 0 }, whileInView: { scale: 1, opacity: 1 }, viewport: { once: true }, className: "mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2" },
          h(Er, { className: "h-[15px] w-[15px] text-white" }), h("span", { className: "font-mono text-xs uppercase tracking-[0.14em] text-white/48" }, t.portfolio)),
        h("h2", { className: "mb-4 text-[clamp(2rem,5vw,3.5rem)] text-white" }, t.projectsTitle), h("p", { className: "mx-auto max-w-2xl text-white/62" }, t.projectsDescription));

  const showFeatured = featured && featured.enabled !== false && safeUrl(featured.url);
  const featuredNode = !showFeatured ? null : isMobile
    ? h(ft.div, { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.16 }, transition: { duration: 0.4, delay: 0.04, ease: EASE }, className: "mobile-reveal" }, h(Q3))
    : h(Z3, { isMobile: false });

  const renderCard = (p, i) => isMobile
    ? h(ft.div, { key: p.name, initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.08 }, transition: { duration: 0.38, delay: i * 0.04, ease: EASE }, className: "mobile-reveal" }, h(K3, { project: p }))
    : h(X3, { key: p.name, project: p, index: i, isMobile: false });
  const cards = withInlineAds(projects, ads, renderCard, (ad) => h(InlineAdCard, { ad, key: "ad-" + ad.id }));

  const sectionClass = isMobile ? "relative z-[2] overflow-hidden bg-transparent px-4 pb-24 pt-20" : "relative z-[2] -mt-10 overflow-hidden bg-[#020508] px-4 pb-24 pt-30 sm:px-6 lg:px-8";
  return h("section", { id: "projects", className: sectionClass },
    h(Vi, { variant: "projects" }),
    h("div", { className: "relative z-10 mx-auto max-w-6xl" }, header, featuredNode,
      projects.length ? h("div", { className: isMobile ? "grid grid-cols-1 gap-6" : "grid grid-cols-1 gap-6 md:grid-cols-2" }, cards) : h("p", { className: "text-center text-white/55" }, "No projects configured.")));
}

export function ProjectsSection({ section, runtime }) {
  return h(TextOverride, { overrides: { projectsTitle: section.title, projectsDescription: section.description } }, h(ProjectsInner, { section, runtime }));
}
