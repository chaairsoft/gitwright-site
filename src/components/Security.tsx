import { useState } from "react";
import {
  Check,
  CheckCircle2,
  FileDiff,
  GitBranch,
  KeyRound,
  ListChecks,
  Lock,
  Play,
  ShieldCheck,
  Sparkles,
  Tag,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/Section";
import { useI18n } from "@/lib/i18n";

const POINTS = [
  {
    icon: Lock,
    title: "security.closed.title",
    body: "security.closed.body",
  },
  {
    icon: ListChecks,
    title: "security.review.title",
    body: "security.review.body",
  },
  {
    icon: Play,
    title: "security.local.title",
    body: "security.local.body",
  },
  {
    icon: KeyRound,
    title: "security.tokens.title",
    body: "security.tokens.body",
  },
] as const;

const PLAN = [
  { icon: GitBranch, command: "git checkout -b feat/actions-panel" },
  { icon: FileDiff, command: "git add src/components/ActionsPanel.tsx" },
  {
    icon: CheckCircle2,
    command: 'git commit -m "feat(actions): add workflow runs"',
  },
  { icon: Tag, command: "git push -u origin feat/actions-panel" },
] as const;

export function Security() {
  const { t } = useI18n();
  const [approved, setApproved] = useState(false);

  return (
    <Section id="security" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -end-24 top-1/2 size-80 -translate-y-1/2 rounded-full bg-primary/10 blur-[100px]" />
      <div className="relative grid items-center gap-10 lg:grid-cols-2">
        <div>
          <SectionHeader
            align="start"
            eyebrow={t("security.eyebrow")}
            title={t("security.title")}
            lead={t("security.lead")}
          />

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {POINTS.map((point) => {
              const Icon = point.icon;
              return (
                <li
                  key={point.title}
                  className="rounded-lg border border-border bg-card/50 p-3"
                >
                  <div className="flex items-center gap-2">
                    <Icon className="size-3.5 text-primary" />
                    <span className="text-[12.5px] font-semibold">
                      {t(point.title)}
                    </span>
                  </div>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
                    {t(point.body)}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="window-shadow overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex items-center gap-2 border-b border-border bg-panel px-4 py-3">
            <span className="flex size-6 items-center justify-center rounded-md bg-primary/12 text-primary">
              <Sparkles className="size-3.5" />
            </span>
            <span className="text-[12.5px] font-semibold">
              {t("security.card.title")}
            </span>
            <Badge
              variant={approved ? "success" : "outline"}
              className="ms-auto text-[10px]"
            >
              <ShieldCheck className="size-3" />
              {t("security.card.note")}
            </Badge>
          </div>

          <div className="px-4 py-3">
            <div className="flex items-center gap-1.5 rounded-md border border-border bg-muted/50 px-2 py-1.5">
              <GitBranch className="size-3 text-muted-foreground" />
              <code className="font-mono text-[11px] text-foreground/80">
                {t("security.card.branch")}
              </code>
              <span className="ms-auto text-[10px] text-muted-foreground">
                {t("security.card.tag")}
              </span>
            </div>

            <ol dir="ltr" className="mt-2 space-y-0.5">
              {PLAN.map((item, index) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.command}
                    className="flex items-center gap-2 rounded-md px-1.5 py-1.5 hover:bg-accent/60"
                  >
                    <span className="w-3.5 text-center font-mono text-[9.5px] text-muted-foreground">
                      {index + 1}
                    </span>
                    <Icon className="size-3 shrink-0 text-muted-foreground" />
                    <code
                      dir="ltr"
                      className="truncate text-start font-mono text-[10.5px] text-foreground/80"
                    >
                      {item.command}
                    </code>
                    <Check className="ms-auto size-3 shrink-0 text-success/70" />
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="flex items-center gap-2 border-t border-border bg-panel px-4 py-3">
            <span className="text-[10.5px] text-muted-foreground">
              {approved ? t("security.card.approved") : t("security.card.demo")}
            </span>
            <Button
              variant="ghost"
              size="sm"
              className="ms-auto h-7 text-[11px]"
              onClick={() => setApproved(false)}
            >
              {t("security.card.cancel")}
            </Button>
            <Button
              size="sm"
              className="h-7 gap-1.5 text-[11px]"
              onClick={() => setApproved(true)}
              disabled={approved}
            >
              <Play className="size-3" />
              {t("security.card.approve")}
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
