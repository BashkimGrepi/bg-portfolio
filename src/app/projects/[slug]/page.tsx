export function generateStaticParams() {
  return [{ slug: "yokoris" }, { slug: "cleanplanner-ai" }, { slug: "saveit" }];
}

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function Project({ params }: ProjectPageProps) {
  const { slug } = await params;

  return (
    <div>
      <h1>Project: {slug}</h1>
    </div>
  );
}
