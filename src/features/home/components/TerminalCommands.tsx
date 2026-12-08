import { terminalCommands } from "../data/terminalCommands";
import type { TerminalCommand } from "../types/terminal";

import { cn } from "@/app/lib/cn";

interface TerminalCommandsProps {
  activeCommand: TerminalCommand;
  onCommandSelect: (command: TerminalCommand) => void;
}

export function TerminalCommands({ activeCommand, onCommandSelect }: TerminalCommandsProps) {
  return (
    <div className="space-y-3 border-t border-border pt-4">
      <p className="text-xs text-muted">Available commands:</p>

      <div role="group" aria-label="Terminal commands" className="flex flex-wrap gap-2">
        {terminalCommands.map((command) => {
          const isActive = activeCommand === command.id;

          return (
            <button
              key={command.id}
              type="button"
              aria-pressed={isActive}
              title={command.description}
              onClick={() => onCommandSelect(command.id)}
              className={cn(
                "inline-flex min-h-11 items-center rounded-md",
                "border px-3 font-mono text-xs",
                "transition-colors duration-150",
                "motion-reduce:transition-none",
                isActive
                  ? "border-primary/50 bg-primary/10 text-primary-light"
                  : "border-border bg-surface-elevated text-muted hover:border-primary/50 hover:text-foreground",
              )}
            >
              {command.id}
            </button>
          );
        })}
      </div>
    </div>
  );
}
