import { ArrowUpRight, Globe, LayoutGrid, List } from "lucide-react";

import { GitHubIcon } from "@/components/github-icon";
import { Button, buttonVariants } from "@/components/ui/button";
import { m } from "@/paraglide/messages.js";
import { getLocale, localizeHref } from "@/paraglide/runtime.js";
import { ProfileAvatar } from "./profile-avatar";
import { githubProfile, profile, type OpenItem } from "./projects";

interface ControlProps {
  tabIndex?: number;
}

export function ProfileButton({
  onOpen,
  tabIndex,
}: ControlProps & { onOpen: OpenItem }) {
  return (
    <h1>
      <button
        type="button"
        tabIndex={tabIndex}
        aria-haspopup="dialog"
        aria-label={m.portfolio_profile_open({ name: profile.title })}
        className="profile-button group flex cursor-pointer items-center gap-2.5 rounded-xl text-left @xs/tile:flex-col @xs/tile:gap-[3cqw]"
        onClick={(event) => onOpen(profile, event.currentTarget)}
      >
        <ProfileAvatar className="profile-avatar pointer-events-none size-10 transition-transform group-hover:scale-105 sm:size-12 @3xs/tile:size-[18cqw]" />
        <span
          data-intro-reveal
          className="flex flex-col gap-1 @xs/tile:items-center"
        >
          <span className="flex items-center gap-1 text-xl leading-none font-bold tracking-[-0.055em] sm:text-[1.4rem] @xs/tile:text-[clamp(1.5rem,7cqw,2rem)]">
            {profile.title}
            <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
          <span className="text-xs leading-none font-medium tracking-[-0.015em] text-muted-foreground sm:text-sm">
            {profile.category()}
          </span>
        </span>
      </button>
    </h1>
  );
}

export function PortfolioLinks({ tabIndex }: ControlProps) {
  const language = getLocale() === "fr" ? "en" : "fr";

  return (
    <nav
      data-intro-reveal
      className="flex items-center gap-2"
      aria-label={m.navigation()}
    >
      <a
        tabIndex={tabIndex}
        className={buttonVariants({ size: "sm" })}
        href={githubProfile}
        target="_blank"
        rel="noopener noreferrer"
        draggable={false}
      >
        <GitHubIcon className="size-4" />
        GitHub
        <ArrowUpRight />
      </a>
      <a
        tabIndex={tabIndex}
        href={localizeHref("/", { locale: language })}
        hrefLang={language}
        aria-label={language === "en" ? "English" : "Français"}
        draggable={false}
        className={buttonVariants({
          size: "sm",
          variant: "outline",
          className: "px-3 uppercase",
        })}
      >
        <Globe />
        {language}
      </a>
    </nav>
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
