import { CircleAlert, Heart } from "lucide-react";
import { GitHubIcon } from "@/components/Header";
import { useI18n } from "@/lib/i18n";
import { LINKS } from "@/lib/links";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="px-4 py-10">
      <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <img
              src={`${import.meta.env.BASE_URL}icon.png`}
              alt=""
              className="size-7 rounded-md ring-1 ring-border/60"
            />
            <span className="text-[15px] font-semibold tracking-tight">
              Gitwright
            </span>
          </div>
          <p className="mt-2.5 max-w-xs text-[12.5px] leading-relaxed text-muted-foreground">
            {t("footer.tagline")}
          </p>
          <a
            href={LINKS.issues}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-warning/30 bg-warning/10 px-2.5 py-1 text-[10.5px] font-medium text-warning hover:bg-warning/15"
          >
            <CircleAlert className="size-3" />
            {t("footer.status")}
          </a>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {t("footer.product")}
          </p>
          <ul className="mt-2.5 space-y-1.5 text-[12.5px] text-muted-foreground">
            {[
              ["features", "footer.features"],
              ["screenshots", "footer.screenshots"],
              ["download", "footer.download"],
              ["faq", "footer.faq"],
            ].map(([id, key]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="transition-colors hover:text-foreground"
                >
                  {t(key as "footer.features")}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {t("footer.project")}
          </p>
          <ul className="mt-2.5 space-y-1.5 text-[12.5px] text-muted-foreground">
            <li>
              <a
                href={LINKS.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
              >
                <GitHubIcon className="size-3.5" />
                {t("footer.github")}
              </a>
            </li>
            <li>
              <a
                href={LINKS.issues}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-foreground"
              >
                {t("footer.issues")}
              </a>
            </li>
            <li>
              <a
                href={LINKS.allReleases}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-foreground"
              >
                {t("footer.releases")}
              </a>
            </li>
            <li>
              <a
                href={LINKS.license}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-foreground"
              >
                {t("footer.license")}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-border pt-5 text-[11px] text-muted-foreground sm:flex-row">
        <p>{t("footer.rights")}</p>
        <p className="inline-flex items-center gap-1.5">
          {t("footer.note")}
          <Heart className="size-3 text-primary" />
        </p>
      </div>
    </footer>
  );
}
