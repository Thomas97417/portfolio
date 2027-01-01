import { appConfig } from "@my-better-t-app/config/app";
import { m } from "@/paraglide/messages.js";
import type { projectFeatures } from "./project-features";
import type { Technology } from "./stack-icon";

interface Details {
  title: string;
  category: () => string;
  description: () => string;
  stack: Technology[];
}

export type Project = Details & {
  slug: keyof typeof projectFeatures;
  github?: string;
  website?: string;
};
type Profile = Details & {
  avatar: string;
  email: string;
  github: string;
  linkedin: string;
  timeZone: string;
};
export type PortfolioItem = Project | Profile;

export const profile: Profile = {
  title: appConfig.name,
  avatar: "/portfolio/thomas.jpg",
  category: m.portfolio_profile_role,
  description: m.portfolio_profile_description,
  stack: ["TypeScript", "React", "TanStack Start", "Convex"],
  email: "throuquette@hotmail.fr",
  github: "https://github.com/Thomas97417",
  linkedin: "https://www.linkedin.com/in/thomas-rouquette-b2b98119b/",
  timeZone: "Europe/Paris",
};

function githubProject(slug: Project["slug"]) {
  return { slug, github: `${profile.github}/${slug}` };
}

export const kscan = {
  slug: "kscan",
  title: "KSCAN",
  category: m.portfolio_kscan_category,
  description: m.portfolio_kscan_description,
  stack: ["Next.js", "React", "Tailwind CSS"],
  website: "https://kscan.io/",
} satisfies Project;

export const projects: Project[] = [
  {
    ...githubProject("toma-stack"),
    title: "Toma Stack",
    category: m.portfolio_toma_category,
    description: m.portfolio_toma_description,
    stack: ["TypeScript", "TanStack Start", "Convex", "Better Auth"],
  },
  {
    ...githubProject("clik"),
    title: "Clik",
    category: m.portfolio_clik_category,
    description: m.portfolio_clik_description,
    stack: ["TypeScript", "React Three Fiber", "Three.js", "Convex"],
    website: "https://clik.build/",
  },
  {
    ...githubProject("easy-comics"),
    title: "Trame",
    category: m.portfolio_comics_category,
    description: m.portfolio_comics_description,
    stack: ["TypeScript", "React", "Convex", "Cloudflare R2"],
  },
  {
    ...githubProject("private-cloud"),
    title: "Fugace",
    category: m.portfolio_cloud_category,
    description: m.portfolio_cloud_description,
    stack: ["TypeScript", "TanStack Start", "Convex", "Cloudflare R2"],
    website: "https://fugace.link/",
  },
  {
    ...githubProject("metadata-reader"),
    title: "Metadata Reader",
    category: m.portfolio_metadata_category,
    description: m.portfolio_metadata_description,
    stack: ["TypeScript", "Next.js", "React", "exifr"],
    website: "https://www.metadata-reader.com/",
  },
  kscan,
  {
    ...githubProject("the-page"),
    title: "The Page",
    category: m.portfolio_page_category,
    description: m.portfolio_page_description,
    stack: ["TypeScript", "React", "Convex", "Tailwind CSS"],
  },
];

export type OpenItem = (
  item: PortfolioItem,
  trigger: HTMLButtonElement,
) => void;
