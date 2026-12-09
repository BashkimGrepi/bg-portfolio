"use client";

import { useEffect } from "react";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error("Global application error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          backgroundColor: "#09090b",
          color: "#fafafa",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <main
          style={{
            display: "grid",
            minHeight: "100dvh",
            placeItems: "center",
            padding: "24px",
            boxSizing: "border-box",
          }}
        >
          <section
            style={{
              maxWidth: "600px",
              width: "100%",
            }}
          >
            <p
              style={{
                color: "#ef4444",
                fontFamily: "monospace",
              }}
            >
              APPLICATION_ERROR
            </p>

            <h1 style={{ fontSize: "36px" }}>Something went wrong.</h1>

            <p
              style={{
                color: "#a1a1aa",
                lineHeight: 1.65,
              }}
            >
              The application encountered an unexpected error. Please try again.
            </p>

            <button
              type="button"
              onClick={reset}
              style={{
                marginTop: "24px",
                minHeight: "44px",
                padding: "12px 24px",
                border: "none",
                borderRadius: "8px",
                backgroundColor: "#10b981",
                color: "#09090b",
                fontSize: "16px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
          </section>
        </main>
      </body>
    </html>
  );
}
