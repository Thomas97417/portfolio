import { FileImage } from "lucide-react";

import { cn } from "@/lib/utils";

const icons = {
  TypeScript: "typescript",
  React: "react_light",
  "React Three Fiber": "react_light",
  "Three.js": "threejs",
  "Next.js": "nextjs",
  "TanStack Start": "tanstack",
  Convex: "convex",
  "Better Auth": "better-auth_light",
  "Cloudflare R2": "cloudflare",
  "Tailwind CSS": "tailwindcss",
  exifr: FileImage,
} as const;

export type Technology = keyof typeof icons;

export function StackIcon({
  name,
  className,
}: {
  name: Technology;
  className: string;
}) {
  const icon = icons[name];
  if (typeof icon !== "string") {
    const Icon = icon;
    return <Icon aria-hidden="true" className={className} />;
  }

  return (
    <img
      alt=""
      src={`/logos/${icon}.svg`}
      className={cn(
        "object-contain",
        (icon === "nextjs" ||
          icon === "threejs" ||
          icon === "better-auth_light") &&
          "dark:invert",
        icon === "react_light" && "dark:brightness-150",
        className,
      )}
    />
  );
}
