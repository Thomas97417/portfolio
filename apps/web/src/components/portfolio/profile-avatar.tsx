import { Avatar } from "@base-ui/react/avatar";

import { appConfig } from "@/lib/app";
import { cn } from "@/lib/utils";
import { profile } from "./projects";

export function ProfileAvatar({ className }: { className: string }) {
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
      <img
        alt=""
        src={appConfig.logo}
        className="absolute -right-[4%] -bottom-[4%] size-[42%] rounded-full bg-background p-[5%]"
      />
    </Avatar.Root>
  );
}
