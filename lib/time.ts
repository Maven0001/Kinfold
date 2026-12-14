/**
 * All schedule times are stored in the PARENT's local timezone ("08:00" in Ibadan),
 * never in the viewer's. These helpers keep that rule in one place.
 */

/** "13:00" -> "1:00 PM" */
export function formatLocalTime(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** Current time in the given IANA timezone, e.g. "9:41 AM". */
export function nowIn(timezone: string, date = new Date()) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: timezone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(date)
    .toUpperCase();
}

/** "Good morning" / "Good afternoon" / "Good evening" in the viewer's own timezone. */
export function greeting(timezone: string, date = new Date()) {
  const h = Number(
    new Intl.DateTimeFormat("en-GB", { timeZone: timezone, hour: "numeric", hourCycle: "h23" }).format(date),
  );
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}
