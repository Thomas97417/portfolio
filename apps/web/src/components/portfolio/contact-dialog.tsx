import { Check, Copy, Mail, X } from "lucide-react";
import { useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { m } from "@/paraglide/messages.js";
import { profile } from "./projects";

function ContactDetails() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">(
    "idle",
  );
  const copied = copyState === "copied";

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  }

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <Dialog.Title className="text-xl font-bold tracking-tight">
          {m.portfolio_contact()}
        </Dialog.Title>
        <Dialog.Close
          aria-label={m.close()}
          className={buttonVariants({ variant: "ghost", size: "icon-sm" })}
        >
          <X className="size-5" />
        </Dialog.Close>
      </div>
      <Dialog.Description className="mt-2 font-medium select-all [overflow-wrap:anywhere]">
        {profile.email}
      </Dialog.Description>
      <div className="mt-5 flex flex-wrap gap-2">
        <a
          href={`mailto:${profile.email}`}
          className={buttonVariants({ size: "sm", className: "grow" })}
        >
          <Mail />
          {m.portfolio_email_send()}
        </a>
        <Button
          size="sm"
          variant="outline"
          className="grow"
          onClick={copyEmail}
        >
          {copied ? <Check className="text-emerald-600" /> : <Copy />}
          <span aria-live="polite">
            {copied ? m.portfolio_email_copied() : m.portfolio_email_copy()}
          </span>
        </Button>
      </div>
      {copyState === "error" && (
        <p role="alert" className="mt-3 text-sm text-destructive">
          {m.portfolio_email_copy_error()}
        </p>
      )}
    </>
  );
}

export function ContactButton({ tabIndex }: { tabIndex?: number }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        tabIndex={tabIndex}
        className={buttonVariants({
          size: "sm",
          className:
            "col-span-full @max-2xs/tile:h-8 @max-2xs/tile:px-2.5 @max-2xs/tile:text-xs",
        })}
      >
        <Mail />
        {m.portfolio_contact()}
      </Dialog.Trigger>
      <DialogContent className="portfolio max-w-sm p-5 sm:p-6">
        <ContactDetails />
      </DialogContent>
    </Dialog.Root>
  );
}
