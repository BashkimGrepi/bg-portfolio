import { ArrowLeft } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <Container className="flex flex-1 flex-col items-center justify-center py-section-mobile md:py-section-tablet">
      <div className="w-full max-w-2xl space-y-8">
        <header className="space-y-4">
          <span className="font-mono text-6xl font-bold text-primary md:text-8xl">404</span>

          <h1 className="typography-page">Lost in the code.</h1>

          <p className="typography-body text-muted">
            The requested page doesn&apos;t exist or has been moved.{" "}
          </p>
        </header>

        <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-xl">
          <div className="flex items-center justify-between border-b border-border bg-surface-elevated px-5 py-4">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="size-3 rounded-full bg-error" />
              <span className="size-3 rounded-full bg-warning" />
              <span className="size-3 rounded-full bg-success" />
            </div>

            <span className="font-mono text-xs text-muted">error.log</span>

            <div className="w-13" aria-hidden="true" />
          </div>

          <div className="space-y-5 p-6 font-mono text-sm md:p-8">
            <div className="flex items-center gap-3">
              <span className="text-primary-light">$</span>
              <span>resolve --route</span>
            </div>

            <p className="text-error">404: Route not found</p>

            <p className="text-muted">Unable to resolve the requested resource.</p>

            <div className="flex items-center gap-3" aria-hidden="true">
              <span className="text-primary-light">$</span>
              <span aria-hidden="true" className="terminal-cursor" />{" "}
            </div>
          </div>
        </div>

        <ButtonLink href="/" variant="primary">
          <ArrowLeft size={18} aria-hidden="true" />
          Return home
        </ButtonLink>
      </div>
    </Container>
  );
}
