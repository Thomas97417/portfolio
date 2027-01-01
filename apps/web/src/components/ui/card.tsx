import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "flex flex-col gap-5 overflow-hidden rounded-2xl border bg-card py-6 text-sm/relaxed text-card-foreground shadow-surface",
        className,
      )}
      {...props}
    />
  );
}
