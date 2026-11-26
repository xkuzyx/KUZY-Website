// Loads the real config/*.config.js files (classic scripts) into a plain object, like the browser does.
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
export function loadConfig(dir = path.join(root, "config")) {
  const sandbox = { window: {} }; vm.createContext(sandbox);
  for (const f of fs.readdirSync(dir).filter((n) => n.endsWith(".config.js")).sort())
    vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), sandbox, { filename: f });
  return sandbox.window.SITE_CONFIG;
}
export { root };
