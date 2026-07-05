import { formatInstalls } from "@/lib/ui";
import type { SiteStats } from "@/lib/skills";

export default function StatsBar({ stats }: { stats: SiteStats }) {
  const items = [
    { label: "Skills", value: stats.totalSkills.toString() },
    { label: "Categories", value: stats.totalCategories.toString() },
    { label: "Agents supported", value: stats.totalAgents.toString() },
    { label: "Total installs", value: formatInstalls(stats.totalInstalls) },
  ];

  return (
    <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="card p-5 text-center">
          <dd className="font-mono text-3xl font-bold text-accent">
            {item.value}
          </dd>
          <dt className="mt-1 text-sm text-muted">{item.label}</dt>
        </div>
      ))}
    </dl>
  );
}
