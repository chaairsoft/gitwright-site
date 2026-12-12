import { ChevronDown } from "lucide-react";
import { Section, SectionHeader } from "@/components/Section";
import { useI18n } from "@/lib/i18n";

const FAQ = [
  { q: "faq.agent.q", a: "faq.agent.a" },
  { q: "faq.providers.q", a: "faq.providers.a" },
  { q: "faq.privacy.q", a: "faq.privacy.a" },
  { q: "faq.free.q", a: "faq.free.a" },
  { q: "faq.warning.q", a: "faq.warning.a" },
  { q: "faq.platforms.q", a: "faq.platforms.a" },
] as const;

export function Faq() {
  const { t } = useI18n();

  return (
    <Section id="faq">
      <SectionHeader eyebrow={t("faq.eyebrow")} title={t("faq.title")} />

      <div className="mx-auto mt-8 max-w-3xl space-y-2">
        {FAQ.map((item) => (
          <details
            key={item.q}
            className="group rounded-xl border border-border bg-card/50 transition-colors open:border-primary/25 open:bg-card"
          >
            <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3.5 text-[13px] font-medium [&::-webkit-details-marker]:hidden">
              {t(item.q)}
              <ChevronDown className="ms-auto size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
            </summary>
            <p className="px-4 pb-4 text-[12.5px] leading-relaxed text-muted-foreground">
              {t(item.a)}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}
