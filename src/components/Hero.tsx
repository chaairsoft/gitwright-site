import { ArrowRight, Download, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { LINKS } from "@/lib/links";
import { useTheme } from "@/lib/theme";
import { GitHubIcon } from "@/components/Header";

export function AppShot({
  src,
  alt,
  title,
  interactive = false,
}: {
  src: string;
  alt: string;
  title: string;
  interactive?: boolean;
}) {
  return (
    <div className="window-shadow overflow-hidden rounded-xl border border-border bg-card">
      <div dir="ltr" className="flex items-center gap-1.5 border-b border-border bg-panel px-3 py-2">
        <span className="size-2.5 rounded-full bg-destructive/70" />
        <span className="size-2.5 rounded-full bg-warning/80" />
        <span className="size-2.5 rounded-full bg-success/70" />
        <span className="mx-auto hidden max-w-[60%] truncate rounded-md border border-border bg-background/70 px-3 py-0.5 text-[10px] text-muted-foreground sm:block">
          {title}
        </span>
        <span className="hidden w-12 sm:block" />
      </div>
      <img
        src={src}
        alt={alt}
        loading={interactive ? "eager" : "lazy"}
        className="block w-full"
      />
    </div>
  );
}

export function Hero() {
  const { t, lang } = useI18n();
  const { theme } = useTheme();
  const shot =
    lang === "ar"
      ? "arabic.png"
      : theme === "dark"
        ? "changes.png"
        : "changes-light.png";

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid mask-radial opacity-70" />
      <div className="pointer-events-none absolute -top-40 start-1/2 size-[38rem] -translate-x-1/2 rounded-full bg-primary/18 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl px-4 pt-14 sm:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <Badge className="animate-fade-in gap-2 border-primary/20 bg-primary/10">
            <span className="size-1.5 rounded-full bg-success" />
            {t("hero.badge")}
          </Badge>

          <h1 className="mt-5 animate-fade-up text-balance text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
            {t("hero.titleLead")}{" "}
            <span className="text-gradient">{t("hero.titleAccent")}</span>
          </h1>

          <p
            className="mx-auto mt-5 max-w-2xl animate-fade-up text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base"
            style={{ animationDelay: "80ms" }}
          >
            {t("hero.lead")}
          </p>

          <div
            className="mt-7 flex animate-fade-up flex-col items-center justify-center gap-2.5 sm:flex-row"
            style={{ animationDelay: "140ms" }}
          >
            <Button asChild size="lg" className="w-full gap-2 sm:w-auto">
              <a href="#download">
                <Download className="size-4" />
                {t("hero.download")}
                <ArrowRight className="size-4 rtl:rotate-180" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full gap-2 sm:w-auto"
            >
              <a href={LINKS.repo} target="_blank" rel="noreferrer">
                <GitHubIcon className="size-4" />
                {t("hero.github")}
                <Star className="size-3.5 text-muted-foreground" />
              </a>
            </Button>
          </div>

          <p
            className="mt-4 animate-fade-up text-[11.5px] text-muted-foreground"
            style={{ animationDelay: "200ms" }}
          >
            {t("hero.note")}
          </p>
        </div>

        <div
          className="mx-auto mt-12 max-w-5xl animate-fade-up pb-14 sm:mt-16"
          style={{ animationDelay: "260ms" }}
        >
          <AppShot
            src={`${import.meta.env.BASE_URL}screenshots/${shot}`}
            alt={t("hero.imageAlt")}
            title={t("hero.window")}
            interactive
          />
        </div>
      </div>
    </section>
  );
}
