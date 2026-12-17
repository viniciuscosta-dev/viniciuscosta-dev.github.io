import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import { Timeline, TimelineItem, TimelineConnectItem } from "@/components/timeline";

export default function PublicationsSection() {
  const section = DATA.sections.publications;
  return (
    <div className="overflow-hidden">
      <div className="flex min-h-0 flex-col gap-y-8 w-full">
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">{section.label}</span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-3 items-center justify-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-center">{section.heading}</h2>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
              {section.text}
            </p>
          </div>
        </div>
        <Timeline>
          {DATA.publications.map((item) => {
            const Icon = item.icon;
            return (
              <TimelineItem key={item.title} className="w-full flex items-start justify-between gap-10">
                <TimelineConnectItem className="flex items-start justify-center">
                  <div className="size-10 bg-card z-10 shrink-0 overflow-hidden p-2 border rounded-full shadow ring-2 ring-border flex-none flex items-center justify-center">
                    <Icon className="size-5 text-muted-foreground" aria-hidden />
                  </div>
                </TimelineConnectItem>
                <div className="flex flex-1 flex-col justify-start gap-2 min-w-0">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[11px] font-medium h-5 px-2">
                      {item.kind}
                    </Badge>
                    {item.dates && (
                      <time className="text-xs text-muted-foreground">{item.dates}</time>
                    )}
                  </div>
                  <h3 className="font-semibold leading-snug">{item.title}</h3>
                  {item.location && (
                    <p className="text-sm text-muted-foreground">{item.location}</p>
                  )}
                  {item.description && (
                    <p className="text-sm text-muted-foreground leading-relaxed wrap-break-word">
                      {item.description}
                    </p>
                  )}
                </div>
              </TimelineItem>
            );
          })}
        </Timeline>
      </div>
    </div>
  );
}
