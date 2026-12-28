import type { Project } from "@/features/projects/types/project";
import { validateProjects } from "@/lib/content/validateProjects";

import { yokoris } from "./yokoris";
import { cleanplanner } from "./cleanplanner";
import { saveit } from "./saveit";
import { txMeter } from "./tx-meter";

const projectEntries: readonly Project[] = [yokoris, cleanplanner, saveit, txMeter];

validateProjects(projectEntries);

export const projects = projectEntries;
