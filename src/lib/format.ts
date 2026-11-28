/** Formats an ISO date ("2026-03-14") as "Mar 2026". */
export function formatDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** True if the string is a usable absolute or mailto URL. */
export function hasUrl(url?: string): url is string {
  return typeof url === "string" && url.trim().length > 0;
}
