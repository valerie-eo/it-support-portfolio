
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import Markdown from "react-markdown";

function createSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/&/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;

  const project = DATA.projects.find(
    (item) => createSlug(item.title) === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-3xl py-8 flex flex-col gap-10">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
      >
        <ArrowLeft className="size-4" />
        Back to projects
      </Link>

      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">Project Case Study</Badge>
          {project.active && (
            <Badge variant="secondary">In Progress</Badge>
          )}
          <span className="text-xs text-muted-foreground">
            {project.dates}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          {project.title}
        </h1>

        <p className="text-muted-foreground leading-relaxed">
          {project.description.split("WORK PERFORMED:")[0]
            .split("OBJECTIVE:")[0]}
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold">Project Details</h2>
        <div className="prose prose-sm max-w-none text-muted-foreground dark:prose-invert leading-relaxed">
          <Markdown>{project.description}</Markdown>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold">
          Tools & Technologies
        </h2>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <Badge key={technology} variant="outline">
              {technology}
            </Badge>
          ))}
        </div>
      </section>

      <section className="border-t pt-6 flex flex-col gap-3">
        <p className="text-sm text-muted-foreground">
          Interested in learning more about this project?
        </p>
        <Link
          href="/#contact"
          className="inline-flex items-center gap-2 font-medium text-sm hover:underline w-fit"
        >
          Get in touch
          <ArrowUpRight className="size-4" />
        </Link>
      </section>
    </main>
  );
}

