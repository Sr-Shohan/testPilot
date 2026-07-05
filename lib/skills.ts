import fs from "node:fs";
import path from "node:path";
import { renderMarkdown, extractToc, type TocItem } from "./markdown";
import {
  type Skill,
  type SiteStats,
  ALL_CATEGORIES,
  CATEGORY_META,
  SUPPORTED_AGENTS,
} from "./skills-data";

// Re-export client-safe data so server code can keep importing from "@/lib/skills".
export type { Skill, SiteStats } from "./skills-data";
export {
  ALL_CATEGORIES,
  CATEGORY_META,
  SUPPORTED_AGENTS,
  agentLabel,
} from "./skills-data";

export interface SkillWithContent extends Skill {
  /** Raw markdown from SKILL.md */
  content: string;
  /** Rendered HTML from SKILL.md */
  html: string;
  /** Table of contents extracted from the markdown headings */
  toc: TocItem[];
}

const SKILLS_DIR = path.join(process.cwd(), "skills");

function isSkill(value: unknown): value is Skill {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === "string" &&
    typeof v.name === "string" &&
    typeof v.slug === "string" &&
    typeof v.summary === "string" &&
    typeof v.category === "string" &&
    typeof v.author === "string" &&
    typeof v.version === "string" &&
    typeof v.installs === "number" &&
    Array.isArray(v.agents) &&
    Array.isArray(v.tags)
  );
}

/**
 * Read and parse every skills/<slug>/skill.json. Skips folders that are missing
 * or have malformed metadata instead of throwing, so one bad skill never takes
 * down the whole build.
 */
export function getAllSkills(): Skill[] {
  if (!fs.existsSync(SKILLS_DIR)) return [];

  const entries = fs.readdirSync(SKILLS_DIR, { withFileTypes: true });
  const skills: Skill[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const metaPath = path.join(SKILLS_DIR, entry.name, "skill.json");
    if (!fs.existsSync(metaPath)) continue;

    try {
      const parsed = JSON.parse(fs.readFileSync(metaPath, "utf-8"));
      if (isSkill(parsed)) {
        skills.push(parsed);
      } else {
        console.warn(`[skills] Skipping ${entry.name}: invalid skill.json`);
      }
    } catch (err) {
      console.warn(`[skills] Skipping ${entry.name}: ${(err as Error).message}`);
    }
  }

  // Default sort: most installs first.
  return skills.sort((a, b) => b.installs - a.installs);
}

/**
 * Read a single skill by slug, including its raw markdown and rendered HTML.
 * Returns null when the skill or its SKILL.md is missing (drives the 404 page).
 */
export async function getSkillBySlug(
  slug: string,
): Promise<SkillWithContent | null> {
  const dir = path.join(SKILLS_DIR, slug);
  const metaPath = path.join(dir, "skill.json");
  const mdPath = path.join(dir, "SKILL.md");

  if (!fs.existsSync(metaPath) || !fs.existsSync(mdPath)) return null;

  let meta: Skill;
  try {
    const parsed = JSON.parse(fs.readFileSync(metaPath, "utf-8"));
    if (!isSkill(parsed)) return null;
    meta = parsed;
  } catch {
    return null;
  }

  const content = fs.readFileSync(mdPath, "utf-8");
  const html = await renderMarkdown(content);
  const toc = extractToc(content);

  return { ...meta, content, html, toc };
}

/** Return the raw SKILL.md text for a slug (used by the download API route). */
export function getSkillMarkdown(slug: string): string | null {
  const mdPath = path.join(SKILLS_DIR, slug, "SKILL.md");
  if (!fs.existsSync(mdPath)) return null;
  return fs.readFileSync(mdPath, "utf-8");
}

export function getSkillsByCategory(category: string): Skill[] {
  return getAllSkills().filter(
    (s) => s.category.toLowerCase() === category.toLowerCase(),
  );
}

export function searchSkills(query: string): Skill[] {
  const q = query.trim().toLowerCase();
  if (!q) return getAllSkills();

  return getAllSkills().filter((s) => {
    const haystack = [s.name, s.summary, s.category, ...s.tags]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

/** Categories that actually have at least one skill, with their counts. */
export function getCategories(): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const skill of getAllSkills()) {
    counts.set(skill.category, (counts.get(skill.category) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

/** All canonical categories with counts (including empty ones), for the grid. */
export function getAllCategoryCards(): {
  name: string;
  count: number;
  description: string;
}[] {
  const counts = new Map<string, number>();
  for (const skill of getAllSkills()) {
    counts.set(skill.category, (counts.get(skill.category) ?? 0) + 1);
  }
  return ALL_CATEGORIES.map((name) => ({
    name,
    count: counts.get(name) ?? 0,
    description: CATEGORY_META[name]?.description ?? "",
  }));
}

export function getTopSkills(limit: number): Skill[] {
  return getAllSkills().slice(0, limit);
}

export function getSiteStats(): SiteStats {
  const skills = getAllSkills();
  return {
    totalSkills: skills.length,
    totalCategories: getCategories().length,
    totalAgents: SUPPORTED_AGENTS.length,
    totalInstalls: skills.reduce((sum, s) => sum + s.installs, 0),
  };
}
