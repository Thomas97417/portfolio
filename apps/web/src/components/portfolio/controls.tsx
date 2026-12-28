import {
  ArrowUpRight,
  Hand,
  LayoutGrid,
  List,
  Minus,
  Plus,
  Scan,
} from "lucide-react";

import { GitHubIcon } from "@/components/github-icon";
import { Button, buttonVariants } from "@/components/ui/button";
import { getLocale, localizeHref } from "@/paraglide/runtime.js";
import { m } from "@/paraglide/messages.js";
import { ProfileAvatar } from "./profile-avatar";
import { githubProfile, profile, type OpenItem } from "./projects";

export function PortfolioHeader({ onOpen }: { onOpen: OpenItem }) {
  const language = getLocale() === "fr" ? "en" : "fr";

  return (
    <header className="portfolio-edge top-0">
      <h1>
        <button
          type="button"
          aria-haspopup="dialog"
          aria-label={m.portfolio_profile_open({ name: profile.title })}
          className="group flex cursor-pointer items-center gap-2.5 rounded-xl text-left sm:gap-3"
          onClick={(event) => onOpen(profile, event.currentTarget)}
        >
          <ProfileAvatar className="size-10 transition-transform group-hover:scale-105 sm:size-12" />
          <span className="flex flex-col gap-1">
            <span className="flex items-center gap-1 text-xl leading-none font-bold tracking-[-0.055em] sm:text-[1.4rem]">
              {profile.title}
              <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            <span className="text-xs leading-none font-medium tracking-[-0.015em] text-muted-foreground sm:text-sm">
              {profile.category()}
            </span>
          </span>
        </button>
      </h1>
      <nav
        className="flex items-center gap-2 sm:gap-5"
        aria-label={m.navigation()}
      >
        <a
          href={localizeHref("/", { locale: language })}
          hrefLang={language}
          aria-label={language === "en" ? "English" : "Français"}
          className="grid size-10 place-items-center rounded-full text-sm font-semibold uppercase transition-colors hover:bg-accent"
        >
          {language}
        </a>
        <a
          className={buttonVariants({
            className:
              "h-10 gap-2 px-4 max-[24rem]:size-11 max-[24rem]:px-0 sm:h-11 sm:px-5",
          })}
          href={githubProfile}
          target="_blank"
          rel="noopener noreferrer"
        >
          <GitHubIcon className="size-[1.125rem]" />
          <span className="max-[24rem]:sr-only">GitHub</span>
          <ArrowUpRight className="size-4 max-sm:hidden" />
        </a>
      </nav>
    </header>
  );
}

interface ToolbarProps {
  list: boolean;
  setList: (value: boolean) => void;
  zoom: number;
  setZoom: (value: number) => void;
  onReset: () => void;
}

export const minZoom = 70;
const maxZoom = 140;

export function PortfolioToolbar({
  list,
  setList,
  zoom,
  setZoom,
  onReset,
}: ToolbarProps) {
  return (
    <footer className="portfolio-edge bottom-0">
      {!list && (
        <div className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground">
          <Hand className="size-[1.125rem] -rotate-12" strokeWidth={1.75} />
          <span className="hidden md:inline">{m.portfolio_drag()}</span>
          <span className="md:hidden">{m.portfolio_swipe()}</span>
        </div>
      )}
      <div
        role="group"
        aria-label={m.portfolio_view()}
        className="portfolio-panel absolute left-1/2 -translate-x-1/2 gap-0.5 p-1"
      >
        {[
          { label: m.portfolio_grid(), Icon: LayoutGrid, value: false },
          { label: m.portfolio_list(), Icon: List, value: true },
        ].map(({ label, Icon, value }) => (
          <Button
            key={label}
            variant={list === value ? "default" : "ghost"}
            aria-pressed={list === value}
            onClick={() => setList(value)}
            className="h-10 gap-2 px-4 max-sm:size-10 max-sm:px-0"
          >
            <Icon className="size-[1.05rem]" />
            <span className="max-sm:sr-only">{label}</span>
          </Button>
        ))}
      </div>
      {!list && (
        <div className="ml-auto flex items-center gap-2.5">
          <div className="portfolio-panel hidden p-0.5 sm:flex">
            <Button
              variant="ghost"
              size="icon"
              aria-label={m.portfolio_zoom_out()}
              disabled={zoom <= minZoom}
              onClick={() => setZoom(zoom - 10)}
            >
              <Minus />
            </Button>
            <output className="w-12 text-center text-sm font-medium tabular-nums">
              {zoom}%
            </output>
            <Button
              variant="ghost"
              size="icon"
              aria-label={m.portfolio_zoom_in()}
              disabled={zoom >= maxZoom}
              onClick={() => setZoom(zoom + 10)}
            >
              <Plus />
            </Button>
          </div>
          <Button
            className="portfolio-panel size-[46px] bg-card hover:bg-accent"
            variant="ghost"
            size="icon"
            aria-label={m.portfolio_reset()}
            title={m.portfolio_reset()}
            onClick={onReset}
          >
            <Scan className="size-[1.15rem]" />
          </Button>
        </div>
      )}
    </footer>
  );
}
