import { Laptop, MapPin } from "lucide-react";

import { cn } from "@/lib/utils";
import { m } from "@/paraglide/messages.js";
import { profile } from "./projects";

const parisTime = new Intl.DateTimeFormat("fr-FR", {
  timeZone: profile.timeZone,
  timeZoneName: "shortOffset",
});

export function ProfileStatus({ id }: { id?: string }) {
  return (
    <span
      id={id}
      className="flex items-center gap-2 text-xs leading-tight font-medium tracking-[-0.015em] text-emerald-700 dark:text-emerald-400"
    >
      <span
        aria-hidden="true"
        className="size-1.5 shrink-0 rounded-full bg-emerald-500 ring-3 ring-emerald-500/15 dark:bg-emerald-400"
      />
      {m.portfolio_profile_status()}
    </span>
  );
}

export function ProfileLocation({ centered = false }: { centered?: boolean }) {
  const offset = parisTime
    .formatToParts()
    .find((part) => part.type === "timeZoneName");

  return (
    <div
      className={cn(
        "grid text-[0.8125rem] leading-snug text-muted-foreground @max-xs/tile:text-xs",
        centered && "justify-items-center",
      )}
    >
      <p className="flex items-center gap-1.5">
        <MapPin aria-hidden="true" className="size-3.5" />
        {m.portfolio_profile_region()}
        <span aria-hidden="true">·</span>
        <span title={m.portfolio_profile_timezone()}>
          {offset?.value ?? m.portfolio_profile_timezone()}
        </span>
      </p>
      <p className="flex items-center gap-1.5">
        <Laptop aria-hidden="true" className="size-3.5" />
        {m.portfolio_profile_work_mode()}
      </p>
    </div>
  );
}
