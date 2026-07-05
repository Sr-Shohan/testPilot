import Link from "next/link";
import type { SkillWithContent } from "@/lib/skills";
import { agentLabel } from "@/lib/skills";
import { formatInstalls, categoryBadgeClass, categorySlug } from "@/lib/ui";
import CopyButton from "./CopyButton";
import DownloadButton from "./DownloadButton";
import CodeBlock from "./CodeBlock";
import ComingSoonBadge from "./ComingSoonBadge";

const INSTALL_COMMAND = (slug: string) => `npx testpilot add ${slug}`;

export default function SkillDetail({ skill }: { skill: SkillWithContent }) {
  const installCmd = INSTALL_COMMAND(skill.slug);

  return (
    <div className="container-page py-10">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-muted-soft">
        <Link href="/" className="hover:text-accent">
          Home
        </Link>
        <span>/</span>
        <Link href="/skills" className="hover:text-accent">
          Skills
        </Link>
        <span>/</span>
        <span className="truncate text-muted">{skill.name}</span>
      </nav>

      {/* Header */}
      <header>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/categories/${categorySlug(skill.category)}`}
            className={`badge ${categoryBadgeClass(skill.category)}`}
          >
            {skill.category}
          </Link>
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {skill.name}
        </h1>
        <p className="mt-2 text-lg text-muted">{skill.summary}</p>

        <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-sm text-muted-soft">
          <span>{skill.category}</span>
          <span>·</span>
          <span>v{skill.version}</span>
          <span>·</span>
          <span>{formatInstalls(skill.installs)} installs</span>
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {skill.tags.map((tag) => (
            <span
              key={tag}
              className="badge border-border bg-bg-elevated text-muted"
            >
              #{tag}
            </span>
          ))}
        </div>
      </header>

      {/* Action bar */}
      <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-border bg-bg-soft p-4">
        <div className="flex flex-1 basis-full items-center gap-2 sm:basis-auto">
          <code className="flex-1 overflow-x-auto rounded-lg border border-border bg-bg-card px-3 py-2 font-mono text-sm text-accent">
            $ {installCmd}
          </code>
          <ComingSoonBadge className="shrink-0" />
        </div>
        <CopyButton
          text={installCmd}
          label="Copy install command"
          copiedLabel="Copied!"
          className="btn btn-secondary"
        />
        <DownloadButton slug={skill.slug} className="btn btn-primary" />
        <a
          href={`/skills/${skill.slug}/SKILL.md`}
          target="_blank"
          rel="noreferrer noopener"
          className="btn btn-secondary"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
          View raw
        </a>
      </div>

      {/* Two-column layout */}
      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
        {/* Main */}
        <div className="min-w-0">
          <section className="card mb-8 p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-soft">
              About this skill
            </h2>
            <p className="mt-2 text-[15px] leading-7 text-zinc-300">
              {skill.summary}. This skill provides detailed, agent-ready
              instructions your AI coding assistant follows when working on{" "}
              {skill.category} testing tasks. Copy the install command above or
              download the raw <code className="font-mono text-accent">SKILL.md</code>{" "}
              to add it to your agent.
            </p>
          </section>

          <article
            data-prose
            className="prose-skill max-w-none"
            dangerouslySetInnerHTML={{ __html: skill.html }}
          />
          <CodeBlock />
        </div>

        {/* Sidebar */}
        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <div className="card divide-y divide-border">
            <SidebarRow label="Category">
              <Link
                href={`/categories/${categorySlug(skill.category)}`}
                className={`badge ${categoryBadgeClass(skill.category)}`}
              >
                {skill.category}
              </Link>
            </SidebarRow>

            <SidebarRow label="Supported agents">
              <div className="flex flex-wrap gap-1.5">
                {skill.agents.map((a) => (
                  <span
                    key={a}
                    className="badge border-border bg-bg-elevated text-zinc-300"
                  >
                    {agentLabel(a)}
                  </span>
                ))}
              </div>
            </SidebarRow>

            <SidebarRow label="Version">
              <span className="font-mono text-sm text-zinc-200">
                v{skill.version}
              </span>
            </SidebarRow>

            <SidebarRow label="Install count">
              <span className="font-mono text-sm text-accent">
                {formatInstalls(skill.installs)}
              </span>
            </SidebarRow>

            <SidebarRow label="Tags">
              <div className="flex flex-wrap gap-1.5">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="badge border-border bg-bg-elevated text-muted"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </SidebarRow>
          </div>

          {skill.toc.length > 0 && (
            <nav className="card mt-4 p-4">
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-soft">
                On this page
              </h3>
              <ul className="space-y-1 text-sm">
                {skill.toc.map((item, i) => (
                  <li
                    key={`${item.slug}-${i}`}
                    className={item.depth === 3 ? "pl-3" : ""}
                  >
                    <a
                      href={`#${item.slug}`}
                      className="block truncate py-0.5 text-muted transition-colors hover:text-accent"
                    >
                      {item.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </aside>
      </div>
    </div>
  );
}

function SidebarRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="p-4">
      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-soft">
        {label}
      </p>
      {children}
    </div>
  );
}
