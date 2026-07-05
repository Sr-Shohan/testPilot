interface ComingSoonBadgeProps {
  className?: string;
  align?: "left" | "right";
}

/**
 * A small amber "CLI coming soon" badge with an accessible hover/focus tooltip
 * clarifying that the install command is display-only for now. Pure CSS tooltip,
 * so it can render as a server component.
 */
export default function ComingSoonBadge({
  className = "",
  align = "left",
}: ComingSoonBadgeProps) {
  const tooltip =
    "The testpilot CLI isn't published yet — this command is a preview. Use “Download SKILL.md” or the raw link to add the skill today.";

  return (
    <span className={`group relative inline-flex ${className}`}>
      <span
        tabIndex={0}
        role="note"
        aria-label={tooltip}
        title={tooltip}
        className="badge cursor-help border-amber-500/30 bg-amber-500/10 text-amber-300"
      >
        <svg
          className="mr-1"
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
        CLI coming soon
      </span>

      <span
        role="tooltip"
        className={`pointer-events-none absolute bottom-full z-20 mb-2 w-64 rounded-lg border border-border bg-bg-elevated px-3 py-2 text-xs leading-5 text-zinc-200 opacity-0 shadow-card transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100 ${
          align === "right" ? "right-0" : "left-0"
        }`}
      >
        {tooltip}
      </span>
    </span>
  );
}
