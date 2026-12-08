import {
  technologies,
  technologyGroups,
  type Technology,
  type TechnologyCategory,
  type TechnologyGroup,
} from "@/content/technologies";

interface GroupedTechnologies extends TechnologyGroup {
  technologies: Technology[];
}

export function getTechnologiesByCategory(category: TechnologyCategory): Technology[] {
  return technologies.filter((technology) => technology.category === category);
}

export function getGroupedTechnologies(): GroupedTechnologies[] {
  return technologyGroups.map((group) => ({
    ...group,
    technologies: getTechnologiesByCategory(group.id),
  }));
}
