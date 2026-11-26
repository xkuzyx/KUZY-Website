// Image workflow: shrinks photos/logos to WebP without visible quality loss.
//   one-time:   npm i -D sharp
//   run:        node scripts/optimize-images.mjs <file-or-folder> [--width 1200] [--quality 82]
// Writes <name>.webp next to each .png/.jpg/.jpeg, then MOVES the original into _originals/ (kept, never uploaded, never deleted).
// Afterwards point your config at the .webp file (e.g. thumbnail: "./Thumbnails/my-card.webp").
// Size guide: card thumbnails 700 px wide, header logo ~360 px, hero logo ~900 px, full-width photos 1600 px. Budget: 250 KB per image.
import fs from "node:fs"; import path from "node:path";
let sharp; try { sharp = (await import("sharp")).default; } catch { console.error("sharp is not installed. Run once:  npm i -D sharp"); process.exit(1); }
const args = process.argv.slice(2), val = (k, d) => { const i = args.indexOf(k); return i >= 0 ? Number(args[i + 1]) : d; };
const target = args.find((a, i) => !a.startsWith("--") && !(i > 0 && args[i - 1].startsWith("--")));
if (!target) { console.error("Usage: node scripts/optimize-images.mjs <file-or-folder> [--width 1200] [--quality 82]"); process.exit(1); }
const width = val("--width", 1600), quality = val("--quality", 82), root = process.cwd();
const walk = (p) => fs.statSync(p).isDirectory() ? fs.readdirSync(p).filter((n) => !["node_modules", "dist", "_originals", "src", ".git"].includes(n) && !n.startsWith(".")).flatMap((n) => walk(path.join(p, n))) : [p];
const kb = (n) => (n / 1024).toFixed(1) + " KB";
for (const f of walk(path.resolve(target)).filter((f) => /\.(png|jpe?g)$/i.test(f) && !/^favicon/i.test(path.basename(f)))) {
  const out = f.replace(/\.(png|jpe?g)$/i, ".webp"), before = fs.statSync(f).size;
  const buf = await sharp(f).rotate().resize({ width, withoutEnlargement: true, kernel: "lanczos3" }).webp({ quality, effort: 6, smartSubsample: true, alphaQuality: 100 }).toBuffer();
  if (buf.length >= before) { console.log(`skip  ${path.relative(root, f)} (webp would not be smaller)`); continue; }
  const keep = path.join(root, "_originals", path.relative(root, f)); fs.mkdirSync(path.dirname(keep), { recursive: true });
  fs.writeFileSync(out, buf); fs.renameSync(f, keep);
  console.log(`ok    ${path.relative(root, f)}  ${kb(before)} -> ${path.relative(root, out)} ${kb(buf.length)}  (original kept in _originals/)`);
}
