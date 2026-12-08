export interface FeaturedProject {
  slug: string;
  title: string;
  category: string;
  description: string;
  technologies: readonly string[];
  image: {
    src: string;
    alt: string;
  };
}
