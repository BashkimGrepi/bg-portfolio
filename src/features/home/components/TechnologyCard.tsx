import Image from "next/image";
import { Code2 } from "lucide-react";

import { cn } from "@/app/lib/cn";
import type { Technology } from "@/content/technologies";

interface TechnologyCardProps {
  technology: Technology;
}

export function TechnologyCard({ technology }: TechnologyCardProps) {
  return (
    <div className="technology-card flex h-full min-w-0 flex-col items-center justify-center gap-3 rounded-lg border border-border bg-surface px-2 py-5 text-center md:px-4 md:py-6">
      <div className="technology-card-icon relative flex size-9 items-center justify-center md:size-10">
        {technology.icon ? (
          <Image
            src={`/images/technologies/${technology.icon}`}
            alt=""
            width={40}
            height={40}
            unoptimized
            className={cn("size-full object-contain", {
              "brightness-0 invert": ["nextjs", "prisma"].includes(technology.id),
            })}
          />
        ) : (
          <Code2 size={32} className="text-primary" aria-hidden="true" />
        )}
      </div>

      <span className="technology-card-label text-xs font-medium break-words text-muted md:text-sm">
        {technology.name}
      </span>
    </div>
  );
}
