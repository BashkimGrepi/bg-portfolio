import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface ProfileInfoCardProps {
  icon: LucideIcon;
  label: string;
  children: ReactNode;
}

export function ProfileInfoCard({ icon: Icon, label, children }: ProfileInfoCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-5 md:p-6">
      <div className="flex items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10">
          <Icon size={20} className="text-primary-light" aria-hidden="true" />
        </div>

        <h2 className="typography-label text-muted">{label}</h2>
      </div>

      <div className="space-y-1">{children}</div>
    </div>
  );
}
