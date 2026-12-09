const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** "Just now", "12 min ago", "2 h ago", "3 days ago". */
export function timeAgo(date: Date, now: Date = new Date()): string {
  const diff = now.getTime() - date.getTime();
  if (diff < MINUTE) return "Just now";
  if (diff < HOUR) return `${Math.floor(diff / MINUTE)} min ago`;
  if (diff < DAY) return `${Math.floor(diff / HOUR)} h ago`;
  const days = Math.floor(diff / DAY);
  return `${days} day${days === 1 ? "" : "s"} ago`;
}

/** "Gave 7 months ago" style label for a past donation; null means first-time donor. */
export function lastGaveLabel(date: Date | null, now: Date = new Date()): string {
  if (!date) return "First donation";
  return `Gave ${monthsAgo(date, now)}`;
}

export function monthsAgo(date: Date, now: Date = new Date()): string {
  const months = Math.max(0, Math.floor((now.getTime() - date.getTime()) / (30.44 * DAY)));
  if (months === 0) return "this month";
  return `${months} month${months === 1 ? "" : "s"} ago`;
}

/** "12 Jan 2027" */
export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Dhaka" });
}

/** "12 Oct" */
export function formatShortDate(date: Date): string {
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "Asia/Dhaka" });
}

/** "November 2025" */
export function formatMonthYear(date: Date): string {
  return date.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "Asia/Dhaka" });
}

/** "8:00 AM" in Bangladesh time. */
export function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Dhaka" });
}

/** "Fri 4 Dec" */
export function formatDayDate(date: Date): string {
  return date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "Asia/Dhaka" });
}
