"use client";

import { useRef, useState } from "react";
import { DEFAULT_TERMINAL_COMMAND } from "../data/terminalCommands";
import type { TerminalCommand } from "../types/terminal";

import { TerminalWindow } from "./TerminalWindow";
import { TerminalPrompt } from "./TerminalPrompt";
import { TerminalCommands } from "./TerminalCommands";
import { TerminalOutput } from "./TerminalOutput";
import type { Project } from "@/features/projects/types/project";

interface InteractiveTerminalProps {
  projects: readonly Project[];
}
export function InteractiveTerminal({ projects }: InteractiveTerminalProps) {
  const [activeCommand, setActiveCommand] = useState<TerminalCommand>(DEFAULT_TERMINAL_COMMAND);

  const outputRef = useRef<HTMLDivElement>(null);

  function handleCommandSelect(command: TerminalCommand) {
    setActiveCommand(command);

    if (outputRef.current) {
      outputRef.current.scrollTop = 0;
    }
  }

  const isCleared = activeCommand === "clear";

  return (
    <TerminalWindow>
      <div className="flex flex-col gap-5">
        <div
          ref={outputRef}
          role="region"
          aria-label="Terminal output"
          tabIndex={0}
          className="h-72 min-w-0 overflow-y-auto overscroll-contain pr-2"
        >
          <div aria-live="polite" aria-atomic="true" className="space-y-4 leading-relaxed">
            {!isCleared && (
              <>
                <TerminalPrompt command={activeCommand} />

                <TerminalOutput command={activeCommand} projects={projects} />
              </>
            )}

            <div className="flex items-center gap-2">
              <TerminalPrompt />

              <span aria-hidden="true" className="h-4 w-2 shrink-0 bg-primary" />
            </div>
          </div>
        </div>

        <TerminalCommands activeCommand={activeCommand} onCommandSelect={handleCommandSelect} />
      </div>
    </TerminalWindow>
  );
}
