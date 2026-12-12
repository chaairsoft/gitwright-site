import { useState } from "react";
import {
  ArrowRight,
  Download,
  Languages,
  Menu,
  Moon,
  Star,
  Sun,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { LINKS, APP_VERSION } from "@/lib/links";
import { useTheme } from "@/lib/theme";

const SECTIONS = [
  { id: "features", key: "nav.features" },
  { id: "screenshots", key: "nav.screenshots" },
  { id: "security", key: "nav.security" },
  { id: "download", key: "nav.download" },
  { id: "faq", key: "nav.faq" },
] as const;

export function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.95.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.18-1.49 3.14-1.18 3.14-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function Header() {
  const { t, lang, setLang } = useI18n();
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const other = lang === "en" ? "ar" : "en";

  return (
    <>
      <div className="border-b border-primary/15 bg-primary/8">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-1.5 text-center text-[11.5px] text-primary">
          <span className="hidden size-1.5 rounded-full bg-primary sm:block" />
          <span>{t("banner.text")}</span>
          <a
            className="inline-flex items-center gap-1 font-medium underline underline-offset-2 hover:text-primary/80"
            href={LINKS.issues}
            target="_blank"
            rel="noreferrer"
          >
            {t("banner.link")}
            <ArrowRight className="size-3 rtl:rotate-180" />
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-4">
          <a href="#top" className="flex items-center gap-2.5">
            <img
              src={`${import.meta.env.BASE_URL}icon.png`}
              alt=""
              className="size-7 rounded-md shadow-sm ring-1 ring-border/60"
            />
            <span className="text-[15px] font-semibold tracking-tight">
              Gitwright
            </span>
            <Badge variant="outline" className="hidden sm:inline-flex">
              v{APP_VERSION}
            </Badge>
          </a>

          <nav className="ms-auto hidden items-center gap-0.5 lg:flex">
            {SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="rounded-md px-2.5 py-1.5 text-[13px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                {t(section.key)}
              </a>
            ))}
          </nav>

          <div className="ms-auto flex items-center gap-1.5 lg:ms-2">
            <Button
              variant="ghost"
              size="icon"
              className="size-8"
              onClick={toggle}
              aria-label={theme === "dark" ? t("theme.toLight") : t("theme.toDark")}
              title={theme === "dark" ? t("theme.toLight") : t("theme.toDark")}
            >
              {theme === "dark" ? (
                <Sun className="size-4" />
              ) : (
                <Moon className="size-4" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="h-8 gap-1.5 px-2 text-[12px]"
              onClick={() => setLang(other)}
              aria-label={`${t("lang.switch")} — ${t("lang.switchAria")}`}
              title={t("lang.switchAria")}
            >
              <Languages className="size-3.5" />
              <span className="hidden sm:inline">{t("lang.switch")}</span>
            </Button>

            <Button
              asChild
              variant="outline"
              size="sm"
              className="hidden h-8 gap-1.5 sm:inline-flex"
            >
              <a href={LINKS.repo} target="_blank" rel="noreferrer">
                <GitHubIcon className="size-3.5" />
                {t("nav.github")}
                <Star className="size-3 text-muted-foreground" />
              </a>
            </Button>

            <Button asChild size="sm" className="hidden h-8 gap-1.5 md:inline-flex">
              <a href="#download">
                <Download className="size-3.5" />
                {t("nav.download")}
              </a>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="size-8 lg:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? t("menu.close") : t("menu.open")}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </Button>
          </div>
        </div>

        {menuOpen ? (
          <div className="border-t border-border bg-background/95 px-4 py-2 lg:hidden">
            <nav className="mx-auto flex max-w-6xl flex-col">
              {SECTIONS.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-md px-2 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
                >
                  {t(section.key)}
                </a>
              ))}
              <a
                href={LINKS.repo}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center gap-2 rounded-md px-2 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                <GitHubIcon className="size-4" />
                {t("nav.github")}
              </a>
            </nav>
          </div>
        ) : null}
      </header>
    </>
  );
}
