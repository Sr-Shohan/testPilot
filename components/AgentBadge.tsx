import { agentLabel } from "@/lib/skills-data";

const AGENT_STYLES: Record<string, string> = {
  cursor: "border-sky-500/30 bg-sky-500/10 text-sky-300",
  "claude-code": "border-orange-500/30 bg-orange-500/10 text-orange-300",
  copilot: "border-violet-500/30 bg-violet-500/10 text-violet-300",
  windsurf: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  cline: "border-pink-500/30 bg-pink-500/10 text-pink-300",
  aider: "border-amber-500/30 bg-amber-500/10 text-amber-300",
};

export default function AgentBadge({ agent }: { agent: string }) {
  const style =
    AGENT_STYLES[agent] ?? "border-border bg-bg-elevated text-zinc-300";
  return <span className={`badge ${style}`}>{agentLabel(agent)}</span>;
}
