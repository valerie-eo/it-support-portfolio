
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

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <div className="text-sm leading-7 text-muted-foreground">
        {children}
      </div>
    </section>
  );
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;

  const project = DATA.projects.find(
    (item) => createSlug(item.title) === slug
  );

  if (!project) {
    notFound();
  }

  const isWindowsProject =
    slug === "windows-system-administration-troubleshooting";

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-10 py-8 px-4">
      <Link
        href="/#projects"
        className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to projects
      </Link>

      <header className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">Project Case Study</Badge>
          {project.active && (
            <Badge variant="secondary">In Progress</Badge>
          )}
          <span className="text-xs text-muted-foreground">
            {project.dates}
          </span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {project.title}
        </h1>

        <p className="text-base leading-7 text-muted-foreground">
          {isWindowsProject
            ? "A practical Windows 11 system health assessment focused on investigating performance, reviewing system errors and examining endpoint security configuration."
            : project.description.split("WORK PERFORMED:")[0].split("OBJECTIVE:")[0]}
        </p>
      </header>

      {isWindowsProject ? (
        <>
          <Section title="Overview">
            This project involved carrying out a practical assessment of a
            Windows 11 environment to understand its system health, identify
            potential performance issues and review important configuration
            settings.
          </Section>

          <Section title="The Challenge">
            The objective was to investigate the system rather than assume
            that it was operating normally. This meant checking resource
            utilisation, reviewing system records and examining security
            configuration to identify anything that might require further
            attention.
          </Section>

          <Section title="My Approach">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Reviewed CPU, memory and disk utilisation using Task Manager.
              </li>
              <li>
                Identified applications using significant system resources.
              </li>
              <li>
                Reviewed startup applications and their impact on system
                startup.
              </li>
              <li>
                Examined Windows Event Viewer for recurring system and
                service errors.
              </li>
              <li>
                Checked BitLocker encryption and protection status.
              </li>
            </ul>
          </Section>

          <Section title="Findings">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Microsoft Edge was among the applications using the most
                system resources.
              </li>
              <li>
                Recurring Service Control Manager errors were identified
                in the system logs.
              </li>
              <li>
                The Windows volume was fully encrypted, but BitLocker
                protection was reported as off.
              </li>
              <li>
                The BitLocker configuration was flagged for further review
                rather than treated as fully protected.
              </li>
            </ul>
          </Section>

          <Section title="Screenshots & Evidence">
            <p>
              Evidence from the practical assessment will be added here,
              including system performance checks, Event Viewer records
              and BitLocker status.
            </p>
            <div className="rounded-lg border border-dashed p-6 text-center">
              <p className="text-sm font-medium text-foreground">
                Project evidence coming soon
              </p>
              <p className="mt-1 text-xs">
                Screenshots from the Windows 11 assessment will be displayed
                in this section.
              </p>
            </div>
          </Section>

          <Section title="Key Takeaways">
            This project demonstrates my ability to approach endpoint
            troubleshooting systematically, investigate Windows system
            records, review security configuration and document findings
            clearly. It also reinforced the importance of verifying system
            status instead of relying on assumptions.
          </Section>
        </>
      ) : (
        <Section title="Project Details">
          <Markdown>{project.description}</Markdown>
        </Section>
      )}

      <Section title="Tools & Technologies">
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <Badge key={technology} variant="outline">
              {technology}
            </Badge>
          ))}
        </div>
      </Section>

      <section className="flex flex-col gap-3 border-t pt-6">
        <p className="text-sm text-muted-foreground">
          Interested in learning more about this project?
        </p>
        <Link
          href="/#contact"
          className="inline-flex w-fit items-center gap-2 text-sm font-medium hover:underline"
        >
          Get in touch
          <ArrowUpRight className="size-4" />
        </Link>
      </section>
    </main>
  );
}
