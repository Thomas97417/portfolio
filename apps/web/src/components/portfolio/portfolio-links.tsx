import { Globe } from "lucide-react";

import { GitHubIcon } from "@/components/github-icon";
import { LinkedInIcon } from "@/components/linkedin-icon";
import { buttonVariants } from "@/components/ui/button";
import { m } from "@/paraglide/messages.js";
import { getLocale, localizeHref } from "@/paraglide/runtime.js";
import { ContactButton } from "./contact-dialog";
import { profile } from "./projects";

const socials = [
  { name: "GitHub", url: profile.github, Icon: GitHubIcon },
  { name: "LinkedIn", url: profile.linkedin, Icon: LinkedInIcon },
];

export function PortfolioLinks({
  tabIndex,
  inProfile,
}: {
  tabIndex?: number;
  inProfile?: boolean;
}) {
  const language = getLocale() === "fr" ? "en" : "fr";

  return (
    <nav
      className={
        inProfile
          ? "grid grid-cols-2 gap-2"
          : "flex items-center gap-2 @max-xs/tile:gap-1.5"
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
          className={buttonVariants({
            variant: "outline",
            size: inProfile ? "sm" : "icon-sm",
            className: inProfile ? "px-2" : "@max-2xs/tile:size-8",
          })}
          target="_blank"
          rel="noopener noreferrer"
          draggable={false}
        >
          <Icon className="size-4" />
          {inProfile && name}
        </a>
      ))}
      {!inProfile && (
        <a
          tabIndex={tabIndex}
          href={localizeHref("/", { locale: language })}
          hrefLang={language}
          aria-label={language === "en" ? "English" : "Français"}
          draggable={false}
          className={buttonVariants({
            size: "sm",
            variant: "outline",
            className:
              "px-3 uppercase @max-xs/tile:w-9 @max-xs/tile:px-0 @max-2xs/tile:size-8",
          })}
        >
          <Globe className="max-[22rem]:hidden @max-[22rem]/tile:hidden" />
          {language}
        </a>
      )}
    </nav>
  );
}
