"use client";

interface CategoryFilterProps {
  categories: { name: string; count: number }[];
  selected: string;
  onSelect: (category: string) => void;
}

export default function CategoryFilter({
  categories,
  selected,
  onSelect,
}: CategoryFilterProps) {
  const options = [{ name: "All", count: 0 }, ...categories];

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
      {options.map((cat) => {
        const active = selected === cat.name;
        return (
          <button
            key={cat.name}
            type="button"
            onClick={() => onSelect(cat.name)}
            aria-pressed={active}
            className={`badge cursor-pointer transition-colors ${
              active
                ? "border-accent bg-accent text-black"
                : "border-border bg-bg-elevated text-muted hover:text-white"
            }`}
          >
            {cat.name}
            {cat.name !== "All" && (
              <span className="ml-1.5 opacity-70">{cat.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
