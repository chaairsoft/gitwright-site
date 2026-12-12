import { ListChecks, MessageSquareText, Play } from "lucide-react";
import { Section, SectionHeader } from "@/components/Section";
import { useI18n } from "@/lib/i18n";

const STEPS = [
  {
    icon: MessageSquareText,
    title: "steps.one.title",
    body: "steps.one.body",
    number: "01",
  },
  {
    icon: ListChecks,
    title: "steps.two.title",
    body: "steps.two.body",
    number: "02",
  },
  {
    icon: Play,
    title: "steps.three.title",
    body: "steps.three.body",
    number: "03",
  },
] as const;

export function Steps() {
  const { t } = useI18n();

  return (
    <Section className="bg-panel/50">
      <SectionHeader
        eyebrow={t("steps.eyebrow")}
        title={t("steps.title")}
        lead={t("steps.lead")}
      />

      <div className="relative mt-10 grid gap-4 md:grid-cols-3">
        <div className="pointer-events-none absolute inset-x-16 top-11 hidden border-t border-dashed border-border md:block" />
        {STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.number}
              className="relative rounded-xl border border-border bg-card/80 p-5 transition-colors hover:border-primary/35"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15">
                  <Icon className="size-5" />
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {step.number}
                </span>
              </div>
              <h3 className="mt-4 text-[15px] font-semibold">{t(step.title)}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                {t(step.body)}
              </p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
