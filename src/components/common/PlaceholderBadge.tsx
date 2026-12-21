export function PlaceholderBadge({ note }: { note?: string }) {
  return (
    <span
      title={note || 'Editable placeholder configured in src/config/profile.ts'}
      className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-amber-400"
    >
      Editable Placeholder
    </span>
  );
}
