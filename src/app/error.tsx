"use client";

import { useEffect } from "react";
import { ArrowLeft, RefreshCw } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("Unexpected application error:", error);
  }, [error]);

  return (
    <Container className="flex flex-1 flex-col items-center justify-center py-section-mobile md:py-section-tablet">
      <div className="w-full max-w-2xl space-y-8">
        <header className="space-y-4">
          <span className="typography-label text-error">Application error</span>

          <h1 className="typography-page">Something went wrong.</h1>

          <p className="typography-body text-muted">
            An unexpected error occurred. Please try again or return to the homepage.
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
              <span>application --status</span>
            </div>

            <p className="text-error">ERROR: Unexpected application failure</p>

            <p className="text-muted">Recovery options available.</p>

            <div className="flex items-center gap-3" aria-hidden="true">
              <span className="text-primary-light">$</span>
              <span aria-hidden="true" className="terminal-cursor" />{" "}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button onClick={reset}>
            <RefreshCw size={18} aria-hidden="true" />
            Try again
          </Button>

          <ButtonLink href="/" variant="secondary">
            <ArrowLeft size={18} aria-hidden="true" />
            Return home
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}
