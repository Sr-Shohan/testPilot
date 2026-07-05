import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import rehypeShiki from "@shikijs/rehype";
import rehypeStringify from "rehype-stringify";
import GithubSlugger from "github-slugger";

let cachedProcessor: Awaited<ReturnType<typeof buildProcessor>> | null = null;

async function buildProcessor() {
  return unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSlug)
    .use(rehypeShiki, {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
      defaultColor: "dark",
    })
    .use(rehypeStringify);
}

/**
 * Render raw markdown into an HTML string with GitHub-flavored markdown
 * features and Shiki syntax highlighting. Reuses a cached processor so we only
 * spin up the Shiki highlighter once per build.
 */
export async function renderMarkdown(markdown: string): Promise<string> {
  if (!cachedProcessor) {
    cachedProcessor = await buildProcessor();
  }
  const file = await cachedProcessor.process(markdown);
  return String(file);
}

/**
 * Extract a flat list of headings (level 2 and 3) from markdown for building a
 * table of contents. Uses a lightweight regex pass — good enough for a docs
 * table of contents and avoids re-parsing the whole tree.
 */
export interface TocItem {
  depth: number;
  text: string;
  slug: string;
}

export function extractToc(markdown: string): TocItem[] {
  const lines = markdown.split("\n");
  const items: TocItem[] = [];
  const slugger = new GithubSlugger();
  let inCodeFence = false;

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    const match = /^(#{2,3})\s+(.*)$/.exec(line);
    if (!match) continue;

    const depth = match[1].length;
    const text = match[2].replace(/[`*]/g, "").trim();
    items.push({ depth, text, slug: slugger.slug(text) });
  }
  return items;
}
