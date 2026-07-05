import Link from "next/link";
import type { Skill } from "@/lib/skills-data";
import { formatInstalls, categoryBadgeClass, categorySlug } from "@/lib/ui";

export default function SkillCard({ skill }: { skill: Skill }) {
  return (
    <article className="card group relative flex h-full flex-col p-5 transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-glow">
      <div className="flex items-start justify-between gap-3">
        <Link
          href={`/categories/${categorySlug(skill.category)}`}
          className={`badge relative z-10 ${categoryBadgeClass(skill.category)}`}
        >
          {skill.category}
        </Link>
        <span className="flex items-center gap-1 font-mono text-xs text-muted-soft">
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          {formatInstalls(skill.installs)}
        </span>
      </div>

      <h3 className="mt-3 text-lg font-semibold text-white">
        <Link href={`/skills/${skill.slug}`} className="after:absolute after:inset-0">
          {skill.name}
        </Link>
      </h3>

      <p className="mt-1.5 line-clamp-2 flex-1 text-sm text-muted">
        {skill.summary}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {skill.tags.slice(0, 4).map((tag) => (
          <span
            key={tag}
            className="badge border-border bg-bg-elevated text-muted"
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3 text-xs text-muted-soft">
        <span className="font-mono">
          {skill.agents.length} {skill.agents.length === 1 ? "agent" : "agents"}
        </span>
        <span className="font-mono">v{skill.version}</span>
      </div>
    </article>
  );
}
