// SECTION REGISTRY: maps a section "type" (from sections.config.js) to the component that draws it.
// To add a NEW TYPE: create src/sections/MySection.jsx, import it here, add one line below, rebuild (npm run build).
// To add another section of an EXISTING type you only edit config/sections.config.js.
//
// PERFORMANCE: the sections of the default layout (hero, projects, resources, shop, contact) are in the first download.
// Types that are off by default (mylife, custom, announcement) are one shared on-demand chunk (src/sections/extras.js):
// a disabled section costs no bytes and no request. A new rarely-used type goes through lazyExtra() the same way.
import { H } from "../vendor/vendor.js";
import { HeroSection } from "../sections/HeroSection.jsx";
import { ProjectsSection } from "../sections/ProjectsSection.jsx";
import { ContactSection } from "../sections/ContactSection.jsx";
import { ResourcesSection } from "../sections/ResourcesSection.jsx";
import { ShopSection } from "../sections/ShopSection.jsx";

const lazyExtra = (name) => H.lazy(() => import("../sections/extras.js").then((m) => ({ default: m[name] })));

export const registry = {
  hero: HeroSection,
  projects: ProjectsSection,
  mylife: lazyExtra("MyLifeSection"),
  contact: ContactSection,
  resources: ResourcesSection,
  shop: ShopSection,
  custom: lazyExtra("CustomSection"),
  announcement: lazyExtra("AnnouncementSection")
};
export const sectionTypes = Object.keys(registry);
