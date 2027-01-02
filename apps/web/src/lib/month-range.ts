import { getLocale } from "@/paraglide/runtime.js";

export function formatMonthRange({
  start,
  end,
}: {
  start: string;
  end: string;
}) {
  const dates = new Intl.DateTimeFormat(getLocale(), {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  return dates.formatRange(new Date(start), new Date(end));
}
