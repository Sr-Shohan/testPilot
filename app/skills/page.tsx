import { Suspense } from "react";
import type { Metadata } from "next";
import SkillsExplorer from "@/components/SkillsExplorer";
import { getAllSkills, getCategories, SUPPORTED_AGENTS } from "@/lib/skills";

export const metadata: Metadata = {
  title: "Browse Skills",
  description:
    "Search and filter every QA automation skill in the directory by category, agent, and popularity.",
};

export default function SkillsPage() {
  const skills = getAllSkills();
  const categories = getCategories();
  // Only offer agent filters for agents that at least one skill supports.
  const usedAgents = new Set(skills.flatMap((s) => s.agents));
  const agents = SUPPORTED_AGENTS.filter((a) => usedAgents.has(a.id)).map(
    (a) => a.id,
  );

  return (
    <div className="container-page py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Browse QA Skills
        </h1>
        <p className="mt-2 max-w-2xl text-muted">
          Search, filter, and sort {skills.length} expert testing skills for AI
          coding agents.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="card p-16 text-center text-muted">Loading skills…</div>
        }
      >
        <SkillsExplorer
          skills={skills}
          categories={categories}
          agents={agents}
        />
      </Suspense>
    </div>
  );
}
