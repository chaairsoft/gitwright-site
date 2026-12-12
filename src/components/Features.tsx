import {
  Eye,
  GitBranch,
  KeyRound,
  Languages,
  Palette,
  Sparkles,
  Tag,
  Workflow,
} from "lucide-react";
import { Section, SectionHeader } from "@/components/Section";
import { useI18n } from "@/lib/i18n";

const FEATURES = [
  { icon: Eye, title: "features.review.title", body: "features.review.body" },
  {
    icon: GitBranch,
    title: "features.local.title",
    body: "features.local.body",
  },
  {
    icon: Sparkles,
    title: "features.optional.title",
    body: "features.optional.body",
  },
  {
    icon: Workflow,
    title: "features.actions.title",
    body: "features.actions.body",
  },
  {
    icon: Tag,
    title: "features.releases.title",
    body: "features.releases.body",
  },
  {
    icon: Languages,
    title: "features.bilingual.title",
    body: "features.bilingual.body",
  },
  {
    icon: Palette,
    title: "features.theme.title",
    body: "features.theme.body",
  },
  {
    icon: KeyRound,
    title: "features.keychain.title",
    body: "features.keychain.body",
  },
] as const;

export function Features() {
  const { t } = useI18n();

  return (
    <Section id="features">
      <SectionHeader
        eyebrow={t("features.eyebrow")}
        title={t("features.title")}
        lead={t("features.lead")}
      />

      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.title}
              className="group rounded-xl border border-border bg-card/50 p-4 transition-all hover:-translate-y-0.5 hover:border-primary/35 hover:bg-card"
            >
              <span className="flex size-8 items-center justify-center rounded-md bg-primary/10 text-primary ring-1 ring-primary/10">
                <Icon className="size-4" />
              </span>
              <h3 className="mt-3 text-[13.5px] font-semibold">
                {t(feature.title)}
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
                {t(feature.body)}
              </p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
