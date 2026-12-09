import type { Project } from "@/features/projects/types/project";
import { validateProjects } from "@/lib/content/validateProjects";

import { yokoris } from "./yokoris";
import { cleanplanner } from "./cleanplanner";
import { saveit } from "./saveit";

const projectEntries: readonly Project[] = [yokoris, cleanplanner, saveit];

validateProjects(projectEntries);

export const projects = projectEntries;
