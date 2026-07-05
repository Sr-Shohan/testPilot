# TestPilot

A directory of QA automation skills for AI coding agents (Cursor, Claude Code,
GitHub Copilot, Windsurf, and more). Browse, search, read full skill docs,
download the raw `SKILL.md`, and copy an install command.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and
**Shiki** for syntax highlighting. Content is plain JSON + Markdown in the repo —
no CMS and no database.

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> The `predev` and `prebuild` scripts automatically copy each skill's
> `SKILL.md` into `public/skills/<slug>/SKILL.md` so direct download links work.

## Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the repo in the [Vercel dashboard](https://vercel.com/new).
3. Deploy — **zero config needed**. The `prebuild` step runs automatically and
   the site is statically generated.

---

## Add a New Skill

1. Create a folder: `skills/my-new-skill/`
2. Add `skill.json` with metadata (schema below).
3. Add `SKILL.md` with the full instructions for the AI agent.
4. Commit and push — the site rebuilds automatically and the new skill appears
   in the catalog, gets its own detail page, and becomes downloadable.

### `skill.json` schema

```json
{
  "id": "my-new-skill",
  "name": "My New Skill",
  "slug": "my-new-skill",
  "summary": "One-line description of what the skill does",
  "category": "E2E",
  "author": "your-handle",
  "version": "1.0.0",
  "installs": 0,
  "agents": ["cursor", "claude-code", "copilot", "windsurf"],
  "tags": ["playwright", "typescript"]
}
```

Valid categories: `E2E`, `API`, `Security`, `CI/CD`, `Accessibility`,
`Performance`, `Browser`, `Unit`.

---

## Download URLs

Each skill's markdown is available at:

```
https://yoursite.com/skills/<slug>/SKILL.md
```

There is also an API fallback that forces a file download with a sensible
filename:

```
GET /api/skills/<slug>/download
→ Content-Disposition: attachment; filename="<slug>-SKILL.md"
```

---

## Project Structure

```text
testpilot/
├── app/                       # Next.js App Router pages + API routes
│   ├── page.tsx               # Home
│   ├── skills/                # Catalog + detail pages
│   ├── categories/            # Category pages
│   └── api/skills/[slug]/download/route.ts
├── components/                # UI components
├── lib/
│   ├── skills.ts              # Reads/parses skills/ at build time
│   └── markdown.ts            # Markdown → HTML (remark/rehype + Shiki)
├── skills/                    # Content: <slug>/skill.json + SKILL.md
├── scripts/copy-skills-to-public.js   # prebuild: copy .md to public/
└── public/skills/             # Generated download files (gitignored)
```

## Available Scripts

| Script                | Description                                        |
| --------------------- | -------------------------------------------------- |
| `npm run dev`         | Start the dev server (copies skills first)         |
| `npm run build`       | Production build (copies skills first)             |
| `npm run start`       | Serve the production build                          |
| `npm run lint`        | Run Next.js ESLint                                  |
| `npm run copy-skills` | Manually copy `SKILL.md` files into `public/`       |

---

## Roadmap (not in this phase)

- `npx testpilot` install CLI (the command shown on the site is display-only)
- Skill submission / publishing flow
- Real install analytics

## License

MIT
