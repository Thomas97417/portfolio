import { m } from "@/paraglide/messages.js";

export const githubProfile = "https://github.com/Thomas97417";

export interface Project {
  slug: string;
  title: string;
  category: () => string;
  description: () => string;
  stack: string[];
  website?: string;
}

export const projects: Project[] = [
  {
    slug: "toma-stack",
    title: "Toma Stack",
    category: m.portfolio_toma_category,
    description: m.portfolio_toma_description,
    stack: ["TypeScript", "TanStack Start", "Convex", "Better Auth"],
  },
  {
    slug: "clik",
    title: "Clik",
    category: m.portfolio_clik_category,
    description: m.portfolio_clik_description,
    stack: ["TypeScript", "React Three Fiber", "Three.js", "Convex"],
    website: "https://clik.build/",
  },
  {
    slug: "easy-comics",
    title: "Easy Comics",
    category: m.portfolio_comics_category,
    description: m.portfolio_comics_description,
    stack: ["TypeScript", "React", "Convex", "Cloudflare R2"],
  },
  {
    slug: "private-cloud",
    title: "Private Cloud",
    category: m.portfolio_cloud_category,
    description: m.portfolio_cloud_description,
    stack: ["TypeScript", "TanStack Start", "Convex", "Cloudflare R2"],
    website: "https://fugace.link/",
  },
  {
    slug: "metadata-reader",
    title: "Metadata Reader",
    category: m.portfolio_metadata_category,
    description: m.portfolio_metadata_description,
    stack: ["TypeScript", "Next.js", "React", "exifr"],
    website: "https://www.metadata-reader.com/",
  },
  {
    slug: "the-page",
    title: "The Page",
    category: m.portfolio_page_category,
    description: m.portfolio_page_description,
    stack: ["TypeScript", "React", "Convex", "Tailwind CSS"],
  },
];

export type OpenProject = (
  project: Project,
  trigger: HTMLButtonElement,
) => void;
