/** Format an install count like 8692 -> "8,692" and 1200000 -> "1.2M". */
export function formatInstalls(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  return n.toLocaleString("en-US");
}

/** Tailwind classes for a category badge, keyed by category name. */
export function categoryBadgeClass(category: string): string {
  const map: Record<string, string> = {
    E2E: "border-accent/30 bg-accent/10 text-accent",
    API: "border-sky-500/30 bg-sky-500/10 text-sky-300",
    Security: "border-red-500/30 bg-red-500/10 text-red-300",
    "CI/CD": "border-violet-500/30 bg-violet-500/10 text-violet-300",
    Accessibility: "border-blue-500/30 bg-blue-500/10 text-blue-300",
    Performance: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    Browser: "border-teal-500/30 bg-teal-500/10 text-teal-300",
    Unit: "border-pink-500/30 bg-pink-500/10 text-pink-300",
  };
  return map[category] ?? "border-border bg-bg-elevated text-zinc-300";
}

/** URL-safe slug for a category (e.g. "CI/CD" -> "ci-cd"). */
export function categorySlug(category: string): string {
  return category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
