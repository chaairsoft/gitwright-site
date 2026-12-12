import { useState } from "react";
import {
  Apple,
  ArrowUpRight,
  Download as DownloadIcon,
  Monitor,
  ShieldAlert,
  Terminal,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GitHubIcon } from "@/components/Header";
import { Section, SectionHeader } from "@/components/Section";
import { useI18n } from "@/lib/i18n";
import { detectOS, LINKS, osLabel, type OS } from "@/lib/links";

const OSES: {
  id: OS;
  title: "download.linux" | "download.windows" | "download.macos";
  body:
    | "download.linuxBody"
    | "download.windowsBody"
    | "download.macosBody";
  icon: typeof Terminal;
}[] = [
  { id: "linux", title: "download.linux", body: "download.linuxBody", icon: Terminal },
  {
    id: "windows",
    title: "download.windows",
    body: "download.windowsBody",
    icon: Monitor,
  },
  { id: "macos", title: "download.macos", body: "download.macosBody", icon: Apple },
];

export function Download() {
  const { t } = useI18n();
  const [os] = useState<OS>(() => detectOS());
  const label = osLabel(os);
  const DetectedIcon = OSES.find((item) => item.id === os)?.icon ?? Terminal;

  return (
    <Section id="download" className="bg-panel/50">
      <SectionHeader
        eyebrow={t("download.eyebrow")}
        title={t("download.title")}
        lead={t("download.lead")}
      />

      <div className="mx-auto mt-9 max-w-3xl">
        <div className="relative overflow-hidden rounded-xl border border-primary/25 bg-card p-5 sm:p-6">
          <div className="pointer-events-none absolute -end-10 -top-10 size-40 rounded-full bg-primary/15 blur-3xl" />
          <div className="relative flex flex-col items-center gap-4 text-center sm:flex-row sm:text-start">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary ring-1 ring-primary/20">
              <DetectedIcon className="size-6" />
            </span>
            <div className="min-w-0 flex-1">
              <Badge variant="outline" className="text-[10px] uppercase tracking-wide">
                {t("download.detected")}
              </Badge>
              <p className="mt-1 text-[15px] font-semibold">{label}</p>
              <p className="text-[12px] text-muted-foreground">
                {t("download.detectedBody", { os: label })}
              </p>
            </div>
            <Button asChild size="lg" className="w-full gap-2 sm:w-auto">
              <a href={LINKS.releases} target="_blank" rel="noreferrer">
                <DownloadIcon className="size-4" />
                {t("download.button", { os: label })}
              </a>
            </Button>
          </div>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {OSES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="rounded-xl border border-border bg-card/60 p-4 transition-colors hover:border-primary/30"
              >
                <div className="flex items-center gap-2">
                  <Icon className="size-4 text-muted-foreground" />
                  <span className="text-[13px] font-semibold">{t(item.title)}</span>
                </div>
                <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
                  {t(item.body)}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex flex-col items-center justify-between gap-3 rounded-lg border border-border bg-card/40 px-4 py-3 sm:flex-row">
          <div className="flex items-start gap-2 text-[11.5px] leading-relaxed text-muted-foreground">
            <ShieldAlert className="mt-0.5 size-3.5 shrink-0 text-warning" />
            <span>{t("download.note")}</span>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={LINKS.allReleases}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[11.5px] font-medium text-primary hover:underline"
            >
              {t("download.releases")}
              <ArrowUpRight className="size-3" />
            </a>
            <a
              href={LINKS.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground hover:text-foreground"
            >
              <GitHubIcon className="size-3.5" />
              {t("nav.github")}
            </a>
          </div>
        </div>

        <p className="mt-3 text-center text-[10.5px] text-muted-foreground">
          {t("download.requirements")}
        </p>
      </div>
    </Section>
  );
}
