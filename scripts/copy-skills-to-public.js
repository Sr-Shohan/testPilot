#!/usr/bin/env node
/**
 * Copies each skills/<slug>/SKILL.md to public/skills/<slug>/SKILL.md so the
 * markdown is directly downloadable at /skills/<slug>/SKILL.md on any static
 * host (including Vercel). Runs automatically via the "prebuild" / "predev"
 * npm scripts.
 */
const fs = require("node:fs");
const path = require("node:path");

const ROOT = process.cwd();
const SKILLS_DIR = path.join(ROOT, "skills");
const PUBLIC_SKILLS_DIR = path.join(ROOT, "public", "skills");

function main() {
  if (!fs.existsSync(SKILLS_DIR)) {
    console.warn("[copy-skills] No skills/ directory found — skipping.");
    return;
  }

  // Start from a clean slate so removed skills don't linger in public/.
  fs.rmSync(PUBLIC_SKILLS_DIR, { recursive: true, force: true });
  fs.mkdirSync(PUBLIC_SKILLS_DIR, { recursive: true });

  const entries = fs.readdirSync(SKILLS_DIR, { withFileTypes: true });
  let copied = 0;

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const slug = entry.name;
    const src = path.join(SKILLS_DIR, slug, "SKILL.md");
    if (!fs.existsSync(src)) {
      console.warn(`[copy-skills] ${slug}: no SKILL.md — skipping.`);
      continue;
    }

    const destDir = path.join(PUBLIC_SKILLS_DIR, slug);
    fs.mkdirSync(destDir, { recursive: true });
    fs.copyFileSync(src, path.join(destDir, "SKILL.md"));
    copied += 1;
    console.log(`[copy-skills] Copied ${slug}/SKILL.md`);
  }

  console.log(`[copy-skills] Done. Copied ${copied} skill file(s).`);
}

main();
