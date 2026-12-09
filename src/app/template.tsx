import type { ReactNode } from "react";

import { PageEntrance } from "@/components/motion/PageEntrance";

interface TemplateProps {
  children: ReactNode;
}

export default function Template({ children }: TemplateProps) {
  return <PageEntrance>{children}</PageEntrance>;
}
