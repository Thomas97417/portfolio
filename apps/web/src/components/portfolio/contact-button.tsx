import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { m } from "@/paraglide/messages.js";
import { profile } from "./projects";

export function ContactButton({ tabIndex }: { tabIndex?: number }) {
  const copyButton = useRef<HTMLButtonElement>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">(
    "idle",
  );
  const copied = copyState === "copied";

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopyState("idle"), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  }

  return (
    <div className="relative col-span-full flex grow rounded-full shadow-surface">
      <a
        href={`mailto:${profile.email}`}
        tabIndex={tabIndex}
        title={profile.email}
        aria-description={profile.email}
        draggable={false}
        className={cn(
          buttonVariants({ size: "sm" }),
          "grow rounded-r-none pr-3 shadow-none focus-visible:z-10 @max-[19.5rem]/links:px-1 @max-[19.5rem]/links:text-xs @max-2xs/tile:h-8",
        )}
      >
        <Mail className="@max-[17.5rem]/links:hidden" />
        {m.portfolio_contact()}
      </a>
      <Button
        ref={copyButton}
        tabIndex={tabIndex}
        size="icon-sm"
        className="w-10 rounded-l-none border-l-primary-foreground/25 pr-0.5 shadow-none focus-visible:z-10 @max-[19.5rem]/links:w-9 @max-2xs/tile:size-8"
        aria-label={m.portfolio_email_copy()}
        title={copied ? m.portfolio_email_copied() : m.portfolio_email_copy()}
        onClick={copyEmail}
      >
        {copied ? <Check /> : <Copy />}
      </Button>
      <span role="status" className="sr-only">
        {copied && m.portfolio_email_copied()}
      </span>
      {copyState === "error" && (
        <div className="absolute bottom-full left-0 z-10 my-2 w-56 rounded-xl border border-input bg-card p-3 text-xs text-card-foreground shadow-lg in-[.portfolio-list]:top-full in-[.portfolio-list]:bottom-auto">
          <p role="alert">{m.portfolio_email_copy_error()}</p>
          <Input
            autoFocus
            readOnly
            tabIndex={tabIndex}
            aria-label={m.profile_email()}
            value={profile.email}
            className="mt-2 h-8 bg-muted p-1.5 text-xs font-medium select-all sm:text-xs"
            onFocus={(event) => event.currentTarget.select()}
            onBlur={() => setCopyState("idle")}
            onKeyDown={(event) => {
              if (event.key !== "Escape") return;
              event.stopPropagation();
              copyButton.current?.focus({ preventScroll: true });
            }}
          />
        </div>
      )}
    </div>
  );
}
