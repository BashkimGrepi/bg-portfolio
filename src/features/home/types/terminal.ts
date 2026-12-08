export type TerminalCommand =
  "whoami" | "skills" | "projects" | "education" | "contact" | "help" | "clear";

export interface TerminalCommandDefinition {
  id: TerminalCommand;
  description: string;
}
