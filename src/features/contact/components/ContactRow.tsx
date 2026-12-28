import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface ContactRowProps {
  icon:
    | LucideIcon
    | typeof import("@tabler/icons-react").IconBrandGithub
    | typeof import("@tabler/icons-react").IconBrandLinkedin;
  label: string;
  value: string;
  children?: ReactNode;
}

export function ContactRow({ icon: Icon, label, value, children }: ContactRowProps) {
  return (
    <div className="flex flex-wrap items-center gap-4 rounded-lg border border-border bg-background p-4 md:p-5">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10">
        <Icon size={20} className="text-primary-light" aria-hidden="true" />
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <dt className="typography-label text-muted">{label}</dt>

        <dd className="text-sm break-all text-foreground">{value}</dd>
      </div>

      {children && <div className="shrink-0">{children}</div>}
    </div>
  );
}
