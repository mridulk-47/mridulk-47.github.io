import fs from "node:fs";
import path from "node:path";
import { parse as parseToml } from "smol-toml";
import type {
  Achievement,
  Award,
  ExperienceEntry,
  NewsItem,
  Project,
  Qualification,
  ResearchArea,
  ServiceEntry,
  SiteConfig,
  SiteLinks,
  SiteMetrics,
  TeachingEntry,
} from "./types";
import { comparePeriodEntries } from "./utils";

const CONTENT_DIR = path.join(process.cwd(), "content");

function readText(file: string): string {
  return fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
}

function readJson<T>(file: string): T {
  return JSON.parse(readText(file)) as T;
}

export function getConfig(): SiteConfig {
  // smol-toml returns null-prototype objects, which can't be serialized to
  // Client Components — normalize through JSON.
  const raw = JSON.parse(
    JSON.stringify(parseToml(readText("config.toml"))),
  ) as unknown as SiteConfig & {
    links?: SiteLinks;
    metrics?: SiteMetrics;
  };
  return {
    ...raw,
    links: raw.links ?? {},
    metrics: raw.metrics ?? { h_index: 0, citations: 0, i10: 0, funded_projects: 0 },
  };
}

export function getResearchAreas(): ResearchArea[] {
  return readJson<ResearchArea[]>("research.json");
}

export function getProjects(): Project[] {
  return readJson<Project[]>("projects.json").filter((p) => !p.hidden);
}

export function getAwards(): Award[] {
  return readJson<Award[]>("awards.json").sort((a, b) => b.year - a.year);
}

export function getTeaching(): TeachingEntry[] {
  return readJson<TeachingEntry[]>("teaching.json");
}

export function getService(): ServiceEntry[] {
  return readJson<ServiceEntry[]>("service.json").sort(comparePeriodEntries);
}

export function getNews(): NewsItem[] {
  return readJson<NewsItem[]>("news.json").sort((a, b) =>
    a.date < b.date ? 1 : a.date > b.date ? -1 : 0,
  );
}

export function getQualifications(): Qualification[] {
  return readJson<Qualification[]>("qualifications.json").sort(
    (a, b) => b.year_end - a.year_end,
  );
}

export function getExperience(): ExperienceEntry[] {
  return readJson<ExperienceEntry[]>("experience.json").sort(comparePeriodEntries);
}

export function getAchievements(): Achievement[] {
  const sortYear = (y: number | string) => {
    const years = String(y).match(/(19|20)\d{2}/g);
    return years ? Math.max(...years.map(Number)) : 0;
  };
  return readJson<Achievement[]>("achievements.json").sort(
    (a, b) => sortYear(b.year) - sortYear(a.year),
  );
}

export function siteUrl(): string {
  // Used for metadataBase / sitemap. Override with NEXT_PUBLIC_SITE_URL.
  return process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.github.io";
}
