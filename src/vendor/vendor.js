// Single import point for third-party code (React, framer-motion, lenis ...).
// Everything is re-exported untouched from vendor.raw.js (the recovered bundle) EXCEPT `ft`:
// `ft` is framer-motion's `motion` proxy, wrapped by src/app/motion.js so every reveal / hover / tap in the
// site gets the same smooth spring "pop" and "slide" feel, scaled by the active theme's motion setting.
export * from "./vendor.raw.js";
import { ft as rawMotion, H as React } from "./vendor.raw.js";
import { createMotionProxy } from "../app/motion.js";
export const ft = createMotionProxy(rawMotion, React);
