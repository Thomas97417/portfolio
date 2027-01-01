import { MapPin } from "lucide-react";

import { m } from "@/paraglide/messages.js";
import { profile } from "./projects";

const parisTime = new Intl.DateTimeFormat("fr-FR", {
  timeZone: profile.timeZone,
  timeZoneName: "shortOffset",
});

export function ProfileStatus() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-1 text-xs leading-none font-medium tracking-normal text-emerald-700 dark:text-emerald-400">
      <span
        aria-hidden="true"
        className="size-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400"
      />
      {m.portfolio_profile_status()}
    </span>
  );
}

export function ProfileLocation() {
  const offset = parisTime
    .formatToParts()
    .find((part) => part.type === "timeZoneName");

  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8125rem] leading-snug text-muted-foreground @max-xs/tile:gap-x-1.5 @max-xs/tile:text-xs">
      <span className="inline-flex items-center gap-1">
        <MapPin aria-hidden="true" className="size-3.5" />
        {m.portfolio_profile_region()}
      </span>
      <span aria-hidden="true">·</span>
      <span title={m.portfolio_profile_timezone()}>
        {offset?.value ?? m.portfolio_profile_timezone()}
      </span>
      <span aria-hidden="true">·</span>
      <span>{m.portfolio_profile_work_mode()}</span>
    </p>
  );
}
