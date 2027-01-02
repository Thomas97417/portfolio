import { appConfig } from "@my-better-t-app/config/app";
import { formatMonthRange } from "@/lib/month-range";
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
  role: () => string;
  period: () => string;
  challenge: () => string;
  results?: () => string;
  status: "live" | "development" | "experimental" | "archived";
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

function personalProject(
  slug: Project["slug"],
  years: string,
  duration: { weeks: number } | { months: number },
) {
  return {
    slug,
    github: `${profile.github}/${slug}`,
    role: m.portfolio_role_solo,
    period: () =>
      "weeks" in duration
        ? m.portfolio_period_weeks({ years, weeks: duration.weeks })
        : m.portfolio_period_months({ years, months: duration.months }),
  };
}

export const kscanPeriod = { start: "2025-04", end: "2025-11" };

export const kscan = {
  slug: "kscan",
  title: "KSCAN",
  category: m.portfolio_kscan_category,
  description: m.portfolio_kscan_description,
  role: m.portfolio_role_freelance,
  period: () =>
    m.portfolio_kscan_period({ range: formatMonthRange(kscanPeriod) }),
  challenge: m.portfolio_kscan_technical,
  status: "live",
  stack: ["Next.js", "React", "Tailwind CSS"],
  website: "https://kscan.io/",
} satisfies Project;

export const projects: Project[] = [
  {
    ...personalProject("toma-stack", "2026", { months: 10 }),
    title: "Toma Stack",
    category: m.portfolio_toma_category,
    description: m.portfolio_toma_description,
    challenge: m.portfolio_toma_technical,
    status: "development",
    stack: ["TypeScript", "TanStack Start", "Convex", "Better Auth"],
  },
  {
    ...personalProject("clik", "2026–2027", { months: 3 }),
    title: "Clik",
    category: m.portfolio_clik_category,
    description: m.portfolio_clik_description,
    challenge: m.portfolio_clik_technical,
    results: m.portfolio_clik_results,
    status: "live",
    stack: ["TypeScript", "React Three Fiber", "Three.js", "Convex"],
    website: "https://clik.build/",
  },
  {
    ...personalProject("easy-comics", "2026–2027", { weeks: 3 }),
    title: "Trame",
    category: m.portfolio_comics_category,
    description: m.portfolio_comics_description,
    challenge: m.portfolio_comics_technical,
    status: "development",
    stack: ["TypeScript", "React", "Convex", "Cloudflare R2"],
  },
  {
    ...personalProject("private-cloud", "2026–2027", { weeks: 3 }),
    title: "Fugace",
    category: m.portfolio_cloud_category,
    description: m.portfolio_cloud_description,
    challenge: m.portfolio_cloud_technical,
    status: "live",
    stack: ["TypeScript", "TanStack Start", "Convex", "Cloudflare R2"],
    website: "https://fugace.link/",
  },
  {
    ...personalProject("metadata-reader", "2024–2027", { months: 31 }),
    title: "Metadata Reader",
    category: m.portfolio_metadata_category,
    description: m.portfolio_metadata_description,
    challenge: m.portfolio_metadata_technical,
    status: "live",
    stack: ["TypeScript", "Next.js", "React", "exifr"],
    website: "https://www.metadata-reader.com/",
  },
  kscan,
  {
    ...personalProject("the-page", "2026", { weeks: 8 }),
    title: "The Page",
    category: m.portfolio_page_category,
    description: m.portfolio_page_description,
    challenge: m.portfolio_page_technical,
    status: "experimental",
    stack: ["TypeScript", "React", "Convex", "Tailwind CSS"],
  },
];

export type OpenItem = (
  item: PortfolioItem,
  trigger: HTMLButtonElement,
) => void;
