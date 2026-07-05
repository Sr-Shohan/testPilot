export default function TagChip({ tag }: { tag: string }) {
  return (
    <span className="badge border-border bg-bg-elevated text-zinc-400">
      #{tag}
    </span>
  );
}
