// Client-safe shared types, constants, and helpers.
// IMPORTANT: This module must NOT import node:fs / node:path so it can be used
// from client components. Filesystem reads live in lib/skills.ts.

export interface Skill {
  id: string;
  name: string;
  slug: string;
  summary: string;
  category: string;
  author: string;
  version: string;
  installs: number;
  agents: string[];
  tags: string[];
}

export interface SiteStats {
  totalSkills: number;
  totalCategories: number;
  totalAgents: number;
  totalInstalls: number;
}

/** Canonical category metadata used across the site. */
export const CATEGORY_META: Record<string, { description: string }> = {
  E2E: {
    description:
      "End-to-end testing skills that drive real browsers and user journeys, from Playwright and Cypress to full delivery-and-report validation flows.",
  },
  API: {
    description:
      "API testing skills covering REST, GraphQL, contract testing, schema validation, and spec-driven suite generation.",
  },
  Security: {
    description:
      "Security testing skills for finding vulnerabilities, hardening applications, and validating authentication and authorization.",
  },
  "CI/CD": {
    description:
      "Continuous integration and delivery skills for wiring tests into pipelines, gating merges, and shipping with confidence.",
  },
  Accessibility: {
    description:
      "Accessibility testing skills for WCAG compliance, screen-reader flows, keyboard navigation, and inclusive design.",
  },
  Performance: {
    description:
      "Performance testing skills for load, stress, and latency testing, plus Core Web Vitals and profiling.",
  },
  Browser: {
    description:
      "Browser automation skills for cross-browser coverage, visual regression, and browser-level tooling.",
  },
  Unit: {
    description:
      "Unit testing skills for fast, isolated tests, mocking strategies, and high-signal coverage.",
  },
};

/** The full canonical list of categories shown on the home page grid. */
export const ALL_CATEGORIES = [
  "E2E",
  "API",
  "Security",
  "CI/CD",
  "Accessibility",
  "Performance",
  "Browser",
  "Unit",
] as const;

/** Agents the directory advertises compatibility with. */
export const SUPPORTED_AGENTS = [
  { id: "cursor", label: "Cursor" },
  { id: "claude-code", label: "Claude Code" },
  { id: "copilot", label: "GitHub Copilot" },
  { id: "windsurf", label: "Windsurf" },
  { id: "cline", label: "Cline" },
  { id: "aider", label: "Aider" },
] as const;

export function agentLabel(id: string): string {
  return SUPPORTED_AGENTS.find((a) => a.id === id)?.label ?? id;
}
