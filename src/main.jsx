// Entry point: validate configuration, install diagnostics, mount the app.
import { h } from "./app/jsx.js";
import { H, db } from "./vendor/vendor.js";
import { installGlobalDiagnostics, debug } from "./utils/debug.js";
import { buildRuntime } from "./app/siteRuntime.js";
import { sectionTypes } from "./app/registry.js";
import { App } from "./app/App.jsx";

installGlobalDiagnostics();
let runtime;
try { runtime = buildRuntime(sectionTypes); }
catch (err) { debug.add("error", "config", `could not read configuration: ${err && err.message}`); throw err; }

document.title = runtime.site.title || document.title;
db.createRoot(document.getElementById("root")).render(h(H.StrictMode, null, h(App, { runtime })));
