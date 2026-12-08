interface TechnologyTagProps {
  name: string;
}

export function TechnologyTag({ name }: TechnologyTagProps) {
  return (
    <span className="inline-flex items-center rounded-md border border-border bg-surface-elevated px-2.5 py-1 font-mono text-xs text-muted">
      {name}
    </span>
  );
}
