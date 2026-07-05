"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Skill } from "@/lib/skills-data";
import SkillCard from "./SkillCard";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import AgentFilter from "./AgentFilter";

type SortKey = "installs" | "alpha" | "newest";

interface SkillsExplorerProps {
  skills: Skill[];
  categories: { name: string; count: number }[];
  agents: string[];
}

export default function SkillsExplorer({
  skills,
  categories,
  agents,
}: SkillsExplorerProps) {
  const params = useSearchParams();

  const initialQuery = params.get("q") ?? "";
  const initialCategory = matchCategory(params.get("category"), categories);
  const initialSort = normalizeSort(params.get("sort"));

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [agent, setAgent] = useState("All");
  const [sort, setSort] = useState<SortKey>(initialSort);

  // Preserve original array order as an "insertion" proxy for "newest".
  const order = useMemo(() => {
    const map = new Map<string, number>();
    skills.forEach((s, i) => map.set(s.slug, i));
    return map;
  }, [skills]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    let result = skills.filter((s) => {
      const matchesCategory = category === "All" || s.category === category;
      const matchesAgent = agent === "All" || s.agents.includes(agent);
      const haystack = [s.name, s.summary, s.category, ...s.tags]
        .join(" ")
        .toLowerCase();
      const matchesQuery = !q || haystack.includes(q);
      return matchesCategory && matchesAgent && matchesQuery;
    });

    result = [...result].sort((a, b) => {
      if (sort === "alpha") return a.name.localeCompare(b.name);
      if (sort === "newest") {
        return (order.get(b.slug) ?? 0) - (order.get(a.slug) ?? 0);
      }
      return b.installs - a.installs;
    });

    return result;
  }, [skills, query, category, agent, sort, order]);

  const isFiltering =
    query.trim() !== "" || category !== "All" || agent !== "All";

  function reset() {
    setQuery("");
    setCategory("All");
    setAgent("All");
  }

  return (
    <div>
      <div className="flex flex-col gap-5">
        <SearchBar value={query} onChange={setQuery} />

        <div className="flex flex-col gap-4 rounded-xl border border-border bg-bg-soft p-4">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-soft">
              Category
            </span>
            <CategoryFilter
              categories={categories}
              selected={category}
              onSelect={setCategory}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-soft">
              Agent
            </span>
            <AgentFilter agents={agents} selected={agent} onSelect={setAgent} />
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          <span className="font-semibold text-white">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "skill" : "skills"}
          {isFiltering && (
            <button
              type="button"
              onClick={reset}
              className="ml-3 text-accent hover:underline"
            >
              Clear filters
            </button>
          )}
        </p>

        <label className="flex items-center gap-2 text-sm text-muted">
          Sort by
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-lg border border-border bg-bg-card px-3 py-1.5 text-sm text-zinc-200 focus:border-accent/60"
          >
            <option value="installs">Most installs</option>
            <option value="alpha">Alphabetical</option>
            <option value="newest">Newest</option>
          </select>
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="card mt-6 flex flex-col items-center justify-center gap-2 p-16 text-center">
          <p className="text-lg font-medium text-white">No skills found</p>
          <p className="text-sm text-muted">
            Try a different search term or clear your filters.
          </p>
          <button type="button" onClick={reset} className="btn btn-secondary mt-2">
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((skill) => (
            <SkillCard key={skill.slug} skill={skill} />
          ))}
        </div>
      )}
    </div>
  );
}

function normalizeSort(value: string | null): SortKey {
  if (value === "alpha" || value === "newest") return value;
  return "installs";
}

function matchCategory(
  value: string | null,
  categories: { name: string }[],
): string {
  if (!value) return "All";
  const found = categories.find(
    (c) => c.name.toLowerCase() === value.toLowerCase(),
  );
  return found?.name ?? "All";
}
