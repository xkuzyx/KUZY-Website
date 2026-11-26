// Pure event logic (no browser APIs) so it can be unit-tested in Node.
// Converts "local date-time in a time zone" to a UTC timestamp and decides which event is active.

/** Offset (ms) of `timeZone` from UTC at the given UTC instant. */
function zoneOffsetMs(utcMs, timeZone) {
  const dtf = new Intl.DateTimeFormat("en-US", { timeZone, hourCycle: "h23",
    year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const p = Object.fromEntries(dtf.formatToParts(new Date(utcMs)).map((x) => [x.type, x.value]));
  const asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  return asUtc - Math.floor(utcMs / 1000) * 1000;
}

/**
 * Parse "YYYY-MM-DDTHH:mm[:ss]" as wall-clock time in `timeZone`.
 * If the string already has Z or +hh:mm it is used as-is. Returns NaN when invalid.
 */
export function parseZonedTime(text, timeZone = "UTC") {
  if (typeof text !== "string" || !text) return NaN;
  if (/(Z|[+-]\d{2}:?\d{2})$/.test(text)) return Date.parse(text);
  const m = text.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?)?$/);
  if (!m) return NaN;
  const [, y, mo, d, h = "0", mi = "0", s = "0"] = m;
  const wall = Date.UTC(+y, +mo - 1, +d, +h, +mi, +s);
  try {
    let guess = wall - zoneOffsetMs(wall, timeZone);
    guess = wall - zoneOffsetMs(guess, timeZone); // second pass handles DST edges
    return guess;
  } catch { return NaN; }
}

/** Is the event inside its date window (ignoring manual override)? */
export function isInWindow(event, now) {
  const start = parseZonedTime(event.start, event.timeZone || "UTC");
  const end = parseZonedTime(event.end, event.timeZone || "UTC");
  if (Number.isNaN(start) || Number.isNaN(end)) return false;
  return now >= start && now < end;
}

/** Is the event active right now? Honors enabled + manual ("on" | "off" | "auto"). */
export function isEventActive(event, now) {
  if (!event || event.enabled === false) return false;
  if (event.manual === "on") return true;
  if (event.manual === "off") return false;
  return isInWindow(event, now);
}

/**
 * Pick the active event. `previewId` (from ?event=id) activates that event for preview.
 * Overlaps: higher priority wins; equal priority -> the one that started later.
 * Returns { active: Event|null, all: Event[] sorted best-first }.
 */
export function resolveActiveEvent(events, now = Date.now(), previewId = null) {
  const list = Array.isArray(events) ? events : [];
  const all = list.filter((e) => e && (e.id === previewId || isEventActive(e, now)));
  all.sort((a, b) => (b.priority || 0) - (a.priority || 0) ||
    (parseZonedTime(b.start, b.timeZone) || 0) - (parseZonedTime(a.start, a.timeZone) || 0));
  return { active: all[0] || null, all };
}

/** Daily theme schedule: returns the theme name of the first window containing `now`, or null. */
export function resolveScheduledTheme(schedule, now = Date.now()) {
  for (const w of Array.isArray(schedule) ? schedule : []) {
    if (!w || !w.theme || !/^\d{2}:\d{2}$/.test(w.from || "") || !/^\d{2}:\d{2}$/.test(w.to || "")) continue;
    let minutes;
    try {
      const parts = new Intl.DateTimeFormat("en-US", { timeZone: w.timeZone || "UTC", hourCycle: "h23", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date(now));
      minutes = +parts.find((p) => p.type === "hour").value * 60 + +parts.find((p) => p.type === "minute").value;
    } catch { continue; }
    const toMin = (s) => +s.slice(0, 2) * 60 + +s.slice(3);
    const a = toMin(w.from), b = toMin(w.to);
    const inside = a <= b ? minutes >= a && minutes < b : minutes >= a || minutes < b; // overnight windows
    if (inside) return w.theme;
  }
  return null;
}
