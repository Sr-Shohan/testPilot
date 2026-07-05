import Link from "next/link";
import type { Skill } from "@/lib/skills";
import { formatInstalls, categoryBadgeClass } from "@/lib/ui";

export default function Leaderboard({ skills }: { skills: Skill[] }) {
  return (
    <div className="card divide-y divide-border overflow-hidden">
      {skills.map((skill, index) => (
        <Link
          key={skill.slug}
          href={`/skills/${skill.slug}`}
          className="group flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-bg-elevated"
        >
          <span
            className={`w-6 shrink-0 text-center font-mono text-sm font-bold ${
              index < 3 ? "text-accent" : "text-muted-soft"
            }`}
          >
            {index + 1}
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="truncate font-medium text-white group-hover:text-accent">
                {skill.name}
              </span>
              <span
                className={`badge hidden shrink-0 sm:inline-flex ${categoryBadgeClass(
                  skill.category,
                )}`}
              >
                {skill.category}
              </span>
            </div>
            <p className="truncate text-xs text-muted-soft">{skill.summary}</p>
          </div>

          <span className="shrink-0 font-mono text-sm text-muted">
            {formatInstalls(skill.installs)}
            <span className="ml-1 text-xs text-muted-soft">installs</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
