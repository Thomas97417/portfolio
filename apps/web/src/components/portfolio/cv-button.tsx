import { Tooltip } from "@base-ui/react/tooltip";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { m } from "@/paraglide/messages.js";

interface CvButtonProps {
  className?: string;
  url?: string | null;
  tabIndex?: number;
}

export function CvButton({ className, url, tabIndex }: CvButtonProps) {
  const [open, setOpen] = useState(false);
  const label = m.portfolio_cv_download();
  const buttonClass = cn(
    className,
    "text-[0.8125rem] font-bold tracking-tight",
    !url && "cursor-help text-muted-foreground",
  );

  if (url) {
    return (
      <a
        href={url}
        download="CV-Thomas-Rouquette.pdf"
        aria-label={label}
        title={label}
        draggable={false}
        tabIndex={tabIndex}
        className={buttonClass}
      >
        CV
      </a>
    );
  }

  return (
    <Tooltip.Root open={open} onOpenChange={setOpen}>
      <Tooltip.Trigger
        aria-disabled="true"
        aria-label={label}
        aria-description={m.portfolio_cv_pending()}
        tabIndex={tabIndex}
        className={buttonClass}
        delay={200}
        closeOnClick={false}
        onClick={() => setOpen(true)}
      >
        CV
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner className="portfolio z-50" sideOffset={6}>
          <Tooltip.Popup
            role="tooltip"
            className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground shadow-md"
          >
            {m.portfolio_cv_pending()}
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}
