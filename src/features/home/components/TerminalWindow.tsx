import type { ReactNode } from "react";

interface TerminalWindowProps {
  children: ReactNode;
}

export function TerminalWindow({ children }: TerminalWindowProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-xl">
      <div className="flex items-center gap-4 border-b border-border bg-surface-elevated px-4 py-3">
        <div aria-hidden="true" className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-error" />
          <span className="size-3 rounded-full bg-warning" />
          <span className="size-3 rounded-full bg-success" />
        </div>

        <p className="flex-1 text-center font-mono text-xs text-muted">bg@portfolio: ~</p>

        <div aria-hidden="true" className="w-13" />
      </div>

      <div className="min-w-0 p-4 font-mono text-sm md:p-6">{children}</div>
    </div>
  );
}
