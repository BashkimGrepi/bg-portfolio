import { ContactLinks } from "./ContactLinks";

export function ContactTerminal() {
  return (
    <section
      aria-label="Contact information"
      className="w-full max-w-3xl overflow-hidden rounded-xl border border-border bg-surface shadow-xl"
    >
      <div className="flex items-center justify-between border-b border-border bg-surface-elevated px-5 py-4">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="size-3 rounded-full bg-error" />
          <span className="size-3 rounded-full bg-warning" />
          <span className="size-3 rounded-full bg-success" />
        </div>

        <span className="font-mono text-xs text-muted">contact.sh</span>

        <div className="w-13" aria-hidden="true" />
      </div>

      <div className="space-y-6 p-5 md:space-y-8 md:p-8">
        <div className="flex items-center gap-3 font-mono text-sm">
          <span className="text-primary-light" aria-hidden="true">
            $
          </span>

          <span>contact --list</span>
        </div>

        <ContactLinks />

        <div className="flex items-center gap-3 font-mono text-sm" aria-hidden="true">
          <span className="text-primary-light">$</span>
          <span aria-hidden="true" className="terminal-cursor" />{" "}
        </div>
      </div>
    </section>
  );
}
