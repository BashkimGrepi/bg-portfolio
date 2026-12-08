import type { TerminalCommand, TerminalCommandDefinition } from "../types/terminal";

export const DEFAULT_TERMINAL_COMMAND: TerminalCommand = "whoami";

export const terminalCommands = [
  {
    id: "whoami",
    description: "Display developer profile",
  },
  {
    id: "skills",
    description: "List technical skills",
  },
  {
    id: "projects",
    description: "Explore selected projects",
  },
  {
    id: "education",
    description: "Display educational background",
  },
  {
    id: "contact",
    description: "Display contact information",
  },
  {
    id: "help",
    description: "List available commands",
  },
  {
    id: "clear",
    description: "Clear terminal output",
  },
] as const satisfies readonly TerminalCommandDefinition[];
