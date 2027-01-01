import { Avatar } from "@base-ui/react/avatar";

import { cn } from "@/lib/utils";
import { m } from "@/paraglide/messages.js";
import { profile } from "./projects";

export function ProfileAvatar({
  className,
  statusId,
}: {
  className: string;
  statusId?: string;
}) {
  return (
    <Avatar.Root
      className={cn(
        "relative inline-flex shrink-0 rounded-full bg-muted",
        className,
      )}
    >
      <Avatar.Fallback className="absolute inset-0 grid place-items-center font-semibold">
        {profile.title[0]}
      </Avatar.Fallback>
      <Avatar.Image
        keepMounted
        src={profile.avatar}
        alt=""
        className="relative size-full rounded-full object-cover data-error:hidden"
      />
      <span
        title={m.portfolio_profile_available()}
        className="profile-availability pointer-events-auto absolute -right-[6%] -bottom-[6%] size-[42%] rounded-full bg-card p-[4%]"
      >
        <svg
          aria-hidden="true"
          viewBox="40 0 70 70"
          className="size-full text-emerald-500 dark:text-emerald-400"
        >
          <use
            href="/portfolio/availability.svg#star"
            strokeWidth="8"
            strokeDasharray="8 2"
            strokeDashoffset="-1"
          />
        </svg>
        <span id={statusId} className="sr-only">
          {m.portfolio_profile_status()}
        </span>
      </span>
    </Avatar.Root>
  );
}
