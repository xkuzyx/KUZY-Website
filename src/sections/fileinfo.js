// Detects the real size + format of a local download (one HEAD request per file, cached).
const MIME = { "application/zip": "ZIP", "application/x-zip-compressed": "ZIP", "application/pdf": "PDF", "audio/mpeg": "MP3", "audio/wav": "WAV", "video/mp4": "MP4", "image/png": "PNG", "image/jpeg": "JPG", "text/plain": "TXT" };
export function extOf(path) {
  const m = String(path || "").split(/[?#]/)[0].match(/\.([a-z0-9]{1,5})$/i);
  return m ? m[1].toUpperCase() : "";
}
export function formatBytes(n) {
  if (!(n > 0)) return "";
  const u = ["B", "KB", "MB", "GB"]; let i = 0;
  while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
  return (i === 0 || n >= 100 ? Math.round(n) : n.toFixed(1)) + " " + u[i];
}
const cache = new Map();
/** Resolves { state: "ok"|"missing"|"unknown", bytes: number|0, format: string }. */
export function loadFileInfo(path) {
  if (!cache.has(path)) {
    const fallback = { state: "unknown", bytes: 0, format: extOf(path) };
    cache.set(path, (typeof location !== "undefined" && location.protocol === "file:") ? Promise.resolve(fallback)
      : fetch(path, { method: "HEAD" }).then((r) => {
          if (!r.ok) return { state: "missing", bytes: 0, format: extOf(path) };
          const type = (r.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
          return { state: "ok", bytes: parseInt(r.headers.get("content-length") || "0", 10) || 0, format: extOf(path) || MIME[type] || "" };
        }).catch(() => fallback));
  }
  return cache.get(path);
}
