import { Globe } from "lucide-react";

import { GitHubIcon } from "@/components/github-icon";
import { LinkedInIcon } from "@/components/linkedin-icon";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { m } from "@/paraglide/messages.js";
import { getLocale, localizeHref } from "@/paraglide/runtime.js";
import { ContactButton } from "./contact-button";
import { CvButton } from "./cv-button";
import { profile } from "./projects";

const socials = [
  { name: "GitHub", url: profile.github, Icon: GitHubIcon },
  { name: "LinkedIn", url: profile.linkedin, Icon: LinkedInIcon },
];

export function LanguageLink({ tabIndex }: { tabIndex?: number }) {
  const language = getLocale() === "fr" ? "en" : "fr";
  const label = language === "en" ? "English" : "Français";

  return (
    <a
      tabIndex={tabIndex}
      href={localizeHref("/", { locale: language })}
      hrefLang={language}
      aria-label={label}
      title={label}
      draggable={false}
      className={cn(
        buttonVariants({ size: "sm", variant: "ghost" }),
        "px-2.5 text-muted-foreground uppercase @max-xs/tile:size-8 @max-xs/tile:px-0",
      )}
    >
      <Globe className="@max-xs/tile:hidden" />
      {language}
    </a>
  );
}

export function PortfolioLinks({
  tabIndex,
  inProfile,
}: {
  tabIndex?: number;
  inProfile?: boolean;
}) {
  const linkClass = buttonVariants({
    variant: "outline",
    size: inProfile ? "sm" : "icon-sm",
    className: inProfile ? "px-2" : "@max-2xs/tile:size-8",
  });

  return (
    <nav
      data-intro-reveal
      className={
        inProfile
          ? "grid grid-cols-2 gap-2"
          : "@container/links flex w-full max-w-[19.5rem] items-center gap-2 @max-xs/tile:gap-1.5"
      }
      aria-label={m.navigation()}
    >
      <ContactButton tabIndex={tabIndex} />
      {socials.map(({ name, url, Icon }) => (
        <a
          key={name}
          href={url}
          aria-label={name}
          title={name}
          tabIndex={tabIndex}
          className={linkClass}
          target="_blank"
          rel="noopener noreferrer"
          draggable={false}
        >
          <Icon className="size-4" />
          {inProfile && name}
        </a>
      ))}
      {!inProfile && (
        <CvButton
          url={import.meta.env.CV_URL}
          tabIndex={tabIndex}
          className={linkClass}
        />
      )}
    </nav>
  );
}
