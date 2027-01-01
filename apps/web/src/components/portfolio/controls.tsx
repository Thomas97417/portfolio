import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { useId } from "react";

import { Button } from "@/components/ui/button";
import { m } from "@/paraglide/messages.js";
import { ProfileAvatar } from "./profile-avatar";
import { ProfileLocation, ProfileStatus } from "./profile-info";
import { profile, type OpenItem } from "./projects";

interface ControlProps {
  tabIndex?: number;
}

export function ProfileIntro({
  onOpen,
  tabIndex,
}: ControlProps & { onOpen: OpenItem }) {
  const statusId = useId();

  return (
    <div className="flex flex-col items-center gap-2 text-center @max-xs/tile:gap-1">
      <h1>
        <button
          type="button"
          tabIndex={tabIndex}
          aria-haspopup="dialog"
          aria-label={m.portfolio_profile_open({ name: profile.title })}
          aria-describedby={statusId}
          className="profile-button group flex cursor-pointer items-center gap-3 rounded-xl text-left @md/tile:flex-col @md/tile:gap-[2cqw]"
          onClick={(event) => onOpen(profile, event.currentTarget)}
        >
          <ProfileAvatar className="pointer-events-none size-14 transition-transform group-hover:scale-105 @3xs/tile:size-[19cqw] @md/tile:size-[15cqw]" />
          <span className="flex flex-col gap-1 @md/tile:items-center">
            <span className="flex items-center gap-1 text-2xl leading-none font-bold tracking-[-0.055em] @max-xs/tile:text-xl @xs/tile:text-[clamp(1.5rem,7cqw,2rem)]">
              {profile.title}
              <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            <span className="text-sm leading-none font-medium tracking-[-0.015em] text-muted-foreground @max-xs/tile:text-xs">
              {profile.category()}
            </span>
            <ProfileStatus id={statusId} />
          </span>
        </button>
      </h1>
      <ProfileLocation centered />
    </div>
  );
}

interface ViewSwitchProps extends ControlProps {
  list: boolean;
  onChange: (list: boolean) => void;
}

export function ViewSwitch({ list, onChange, tabIndex }: ViewSwitchProps) {
  return (
    <div
      role="group"
      aria-label={m.portfolio_view()}
      className="flex items-center gap-0.5 rounded-full bg-muted p-1 @max-[22rem]/tile:p-0.5"
    >
      {[
        { label: m.portfolio_grid(), Icon: LayoutGrid, value: false },
        { label: m.portfolio_list(), Icon: List, value: true },
      ].map(({ label, Icon, value }) => (
        <Button
          key={label}
          tabIndex={tabIndex}
          variant={list === value ? "default" : "ghost"}
          aria-pressed={list === value}
          aria-label={label}
          title={label}
          onClick={() => onChange(value)}
          size="sm"
          className="px-3 @max-[22rem]/tile:h-8 @max-[22rem]/tile:px-2 @max-xs/tile:w-8 @max-xs/tile:px-0"
        >
          <Icon />
          <span className="@max-xs/tile:hidden">{label}</span>
        </Button>
      ))}
    </div>
  );
}
