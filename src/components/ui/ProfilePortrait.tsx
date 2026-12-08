import Image from "next/image";

import { profile } from "@/content/profile";
import { cn } from "@/app/lib/cn";

interface ProfilePortraitProps {
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function ProfilePortrait({
  className,
  priority = false,
  sizes = "(min-width: 768px) 96px, 80px",
}: ProfilePortraitProps) {
  return (
    <div
      className={cn(
        "relative size-20 shrink-0 overflow-hidden",
        "rounded-xl border border-primary/30 bg-surface",
        "md:size-24",
        className,
      )}
    >
      <Image
        src={profile.portrait.src}
        alt={profile.portrait.alt}
        fill
        sizes={sizes}
        preload={priority}
        className="object-cover object-center"
      />
    </div>
  );
}
