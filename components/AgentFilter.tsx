"use client";

import { agentLabel } from "@/lib/skills-data";

interface AgentFilterProps {
  agents: string[];
  selected: string;
  onSelect: (agent: string) => void;
}

export default function AgentFilter({
  agents,
  selected,
  onSelect,
}: AgentFilterProps) {
  const options = ["All", ...agents];

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by agent">
      {options.map((agent) => {
        const active = selected === agent;
        return (
          <button
            key={agent}
            type="button"
            onClick={() => onSelect(agent)}
            aria-pressed={active}
            className={`badge cursor-pointer transition-colors ${
              active
                ? "border-accent-blue bg-accent-blue/20 text-accent-blue"
                : "border-border bg-bg-elevated text-muted hover:text-white"
            }`}
          >
            {agent === "All" ? "All agents" : agentLabel(agent)}
          </button>
        );
      })}
    </div>
  );
}
