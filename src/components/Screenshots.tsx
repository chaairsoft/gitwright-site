import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AppShot } from "@/components/Hero";
import { Section, SectionHeader } from "@/components/Section";
import { useI18n } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

const SHOTS = [
  {
    value: "changes",
    tab: "shots.changes.tab",
    caption: "shots.changes.caption",
    alt: "shots.alt.changes",
    file: "changes.png",
    fileLight: "changes-light.png",
  },
  {
    value: "history",
    tab: "shots.history.tab",
    caption: "shots.history.caption",
    alt: "shots.alt.history",
    file: "history.png",
    fileLight: "history-light.png",
  },
  {
    value: "status",
    tab: "shots.status.tab",
    caption: "shots.status.caption",
    alt: "shots.alt.status",
    file: "git-status.png",
    fileLight: "git-status-light.png",
  },
  {
    value: "arabic",
    tab: "shots.arabic.tab",
    caption: "shots.arabic.caption",
    alt: "shots.alt.arabic",
    file: "arabic.png",
    fileLight: "arabic.png",
  },
] as const;

export function Screenshots() {
  const { t, lang } = useI18n();
  const { theme } = useTheme();

  return (
    <Section id="screenshots">
      <SectionHeader
        eyebrow={t("shots.eyebrow")}
        title={t("shots.title")}
        lead={t("shots.lead")}
      />

      <Tabs
        key={lang}
        defaultValue={lang === "ar" ? "arabic" : "changes"}
        className="mt-8 flex flex-col items-center"
      >
        <TabsList>
          {SHOTS.map((shot) => (
            <TabsTrigger key={shot.value} value={shot.value}>
              {t(shot.tab)}
            </TabsTrigger>
          ))}
        </TabsList>

        {SHOTS.map((shot) => (
          <TabsContent key={shot.value} value={shot.value} className="w-full">
            <div className="mx-auto max-w-5xl">
              <AppShot
                src={`${import.meta.env.BASE_URL}screenshots/${
                  theme === "dark" ? shot.file : shot.fileLight
                }`}
                alt={t(shot.alt)}
                title={`Gitwright — ${t(shot.tab)}`}
              />
              <p className="mx-auto mt-4 max-w-2xl text-center text-[12.5px] leading-relaxed text-muted-foreground">
                {t(shot.caption)}
              </p>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </Section>
  );
}
