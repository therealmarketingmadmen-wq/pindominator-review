export function AdBadge({ text = "Ad" }: { text?: string }) {
  return (
    <span className="inline-flex items-center rounded border border-amber-700 bg-amber-100 px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-amber-950">
      {text}
    </span>
  );
}
