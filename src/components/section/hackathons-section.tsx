import {
  Timeline,
  TimelineItem,
  TimelineConnectItem,
} from "@/components/timeline";

export default function HackathonsSection() {
  const principles = [
    {
      number: "01",
      title: "People before technology",
      description:
        "Technology exists to help people do their work better. I believe good IT support starts with understanding the person behind the problem, listening carefully and making sure they feel supported.",
    },
    {
      number: "02",
      title: "Understand before solving",
      description:
        "A quick fix is not always the right fix. I take time to understand what's happening, ask the right questions and identify the root cause before deciding on a solution.",
    },
    {
      number: "03",
      title: "Solutions over appearances",
      description:
        "The goal isn't simply to make a problem disappear. It's to find practical, reliable solutions that address the issue and help people get back to what matters.",
    },
    {
      number: "04",
      title: "Ownership and accountability",
      description:
        "Good support means taking responsibility, following through and communicating clearly. I believe in seeing issues through rather than leaving people wondering what happens next.",
    },
  ];

  return (
    <section id="approach" className="overflow-hidden">
      <div className="flex min-h-0 flex-col gap-y-8 w-full">
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">
                My Approach
              </span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>

          <div className="flex flex-col gap-y-3 items-center justify-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-center">
              Good support starts with people.
            </h2>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
              I believe effective IT support goes beyond fixing technical
              issues. It is about understanding people, solving the right
              problems and making technology work better for everyone.
            </p>
          </div>
        </div>

        <Timeline>
          {principles.map((principle) => (
            <TimelineItem
              key={principle.number}
              className="w-full flex items-start justify-between gap-10"
            >
              <TimelineConnectItem className="flex items-start justify-center">
                <div className="size-10 bg-card z-10 shrink-0 border rounded-full shadow ring-2 ring-border flex items-center justify-center">
                  <span className="text-xs font-semibold text-muted-foreground">
                    {principle.number}
                  </span>
                </div>
              </TimelineConnectItem>

              <div className="flex flex-1 flex-col justify-start gap-2 min-w-0">
                <h3 className="font-semibold leading-tight">
                  {principle.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed wrap-break-word">
                  {principle.description}
                </p>
              </div>
            </TimelineItem>
          ))}
        </Timeline>
      </div>
    </section>
  );
}

