import type { TimelineEntry } from "@/features/about/types/about";

interface TimelineItemProps {
  entry: TimelineEntry;
  index: number;
}

export function TimelineItem({ entry, index }: TimelineItemProps) {
  return (
    <li className="relative min-w-0 pb-8 pl-10 last:pb-0 lg:pt-12 lg:pb-0 lg:pl-0">
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 z-10 flex size-7 items-center justify-center rounded-full border border-primary/40 bg-background font-mono text-xs font-medium text-primary-light"
      >
        {String(index + 1).padStart(2, "0")}
      </div>

      <div className="flex h-full flex-col gap-4 rounded-xl border border-border bg-surface p-5 md:p-6">
        <span className="typography-label text-primary-light">{entry.period}</span>

        <h3 className="text-lg leading-snug font-semibold">{entry.title}</h3>

        <p className="typography-secondary">{entry.description}</p>
      </div>
    </li>
  );
}
