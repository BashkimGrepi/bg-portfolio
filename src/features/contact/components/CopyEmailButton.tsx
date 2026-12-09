"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

import { Button } from "@/components/ui/Button";

interface CopyEmailButtonProps {
  email: string;
}

type CopyStatus = "idle" | "copied" | "error";

const RESET_DELAY_MS = 2500;

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<CopyStatus>("idle");

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
    }

    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }

    timeoutRef.current = setTimeout(() => {
      setStatus("idle");
      timeoutRef.current = null;
    }, RESET_DELAY_MS);
  }

  const isCopied = status === "copied";

  return (
    <div className="flex flex-col items-end gap-2">
      <Button
        variant="secondary"
        onClick={handleCopy}
        disabled={isCopied}
        aria-label={isCopied ? "Email copied" : "Copy email address"}
        className="min-w-24"
      >
        {isCopied ? (
          <Check size={16} className="text-success" aria-hidden="true" />
        ) : (
          <Copy size={16} aria-hidden="true" />
        )}

        {isCopied ? "Copied" : "Copy"}
      </Button>

      <span role="status" className={status === "error" ? "text-xs text-error" : "sr-only"}>
        {status === "copied" && "Email address copied."}

        {status === "error" && "Copy failed. Please copy manually."}
      </span>
    </div>
  );
}
