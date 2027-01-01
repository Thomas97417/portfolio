import { MapPin } from "lucide-react";

import { m } from "@/paraglide/messages.js";
import { profile } from "./projects";

const parisTime = new Intl.DateTimeFormat("fr-FR", {
  timeZone: profile.timeZone,
  timeZoneName: "shortOffset",
});

export function ProfileLocation() {
  const offset = parisTime
    .formatToParts()
    .find((part) => part.type === "timeZoneName");

  return (
    <p
      data-intro-reveal
      className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8125rem] leading-snug text-muted-foreground @max-xs/tile:gap-x-1.5 @max-xs/tile:text-xs"
    >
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
