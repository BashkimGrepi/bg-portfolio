interface TerminalPromptProps {
  command?: string;
}

export function TerminalPrompt({ command }: TerminalPromptProps) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-2">
      <span className="font-medium text-primary">bg@portfolio</span>

      <span className="text-muted">:</span>

      <span className="text-primary-light">~</span>

      <span className="text-muted">$</span>

      {command && <span className="text-foreground">{command}</span>}
    </div>
  );
}
