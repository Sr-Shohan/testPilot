import Link from "next/link";
import { categorySlug, categoryBadgeClass } from "@/lib/ui";

interface CategoryCard {
  name: string;
  count: number;
  description: string;
}

const ICONS: Record<string, string> = {
  E2E: "M4 17l6-6-6-6M12 19h8",
  API: "M4 7h16M4 12h16M4 17h10",
  Security: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  "CI/CD": "M21 12a9 9 0 1 1-6.2-8.6M21 3v6h-6",
  Accessibility: "M12 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM4 8h16M12 8v8m-4 4 4-4 4 4",
  Performance: "M13 2 3 14h9l-1 8 10-12h-9l1-8z",
  Browser: "M3 4h18v16H3zM3 8h18",
  Unit: "M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11",
};

export default function CategoryGrid({
  categories,
}: {
  categories: CategoryCard[];
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {categories.map((cat) => (
        <Link
          key={cat.name}
          href={`/categories/${categorySlug(cat.name)}`}
          className="card group flex flex-col p-5 transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-glow"
        >
          <div className="flex items-center justify-between">
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-lg border ${categoryBadgeClass(
                cat.name,
              )}`}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={ICONS[cat.name] ?? "M4 7h16M4 12h16M4 17h16"} />
              </svg>
            </span>
            <span className="font-mono text-xs text-muted-soft">
              {cat.count} {cat.count === 1 ? "skill" : "skills"}
            </span>
          </div>
          <h3 className="mt-4 font-semibold text-white group-hover:text-accent">
            {cat.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm text-muted">
            {cat.description}
          </p>
        </Link>
      ))}
    </div>
  );
}
