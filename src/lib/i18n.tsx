import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "ar";

const en = {
  "meta.title": "Gitwright — Git with a plan you can review",

  "banner.text": "Gitwright is under active development.",
  "banner.link": "Report a bug or request a feature",

  "nav.features": "Features",
  "nav.screenshots": "Screenshots",
  "nav.security": "Security",
  "nav.download": "Download",
  "nav.faq": "FAQ",
  "nav.github": "GitHub",
  "nav.star": "Star",

  "theme.toLight": "Switch to light theme",
  "theme.toDark": "Switch to dark theme",
  "lang.switch": "العربية",
  "lang.switchAria": "Switch to Arabic",
  "menu.open": "Open menu",
  "menu.close": "Close menu",

  "hero.badge": "Open source · MIT",
  "hero.titleLead": "Git with a plan",
  "hero.titleAccent": "you can review.",
  "hero.lead":
    "Describe the workflow you want, review every step, then run it on real git. The agent is optional — Gitwright is a full Git client on its own.",
  "hero.download": "Download free",
  "hero.github": "View on GitHub",
  "hero.note": "Linux · Windows · macOS",
  "hero.imageAlt":
    "Gitwright showing a repository with changed files, diffs and a commit composer.",
  "hero.window": "Gitwright — chaairsoft/gitwright",

  "steps.eyebrow": "How it works",
  "steps.title": "Three steps. No surprises.",
  "steps.lead":
    "The agent proposes, the app executes. You stay in control of every command.",
  "steps.one.title": "Describe",
  "steps.one.body":
    "Say what you want in plain language: commit, branch, merge, rebase, or open a pull request.",
  "steps.two.title": "Review",
  "steps.two.body":
    "Gitwright turns it into a closed set of Git actions and shows the exact plan. Nothing has run yet.",
  "steps.three.title": "Run",
  "steps.three.body":
    "Approve the plan and it runs locally on real git. What you get is an ordinary repository.",

  "features.eyebrow": "Features",
  "features.title": "A real Git client, with an agent on top.",
  "features.lead":
    "Everything works without a model key. The agent only removes the typing.",
  "features.review.title": "Review before run",
  "features.review.body":
    "Every plan is listed action by action. Nothing touches your repository until you approve it.",
  "features.local.title": "Real git, local-first",
  "features.local.body":
    "Commits, branches, merges, rebases and remotes run through your own git. Your code stays on your machine.",
  "features.optional.title": "Agent optional",
  "features.optional.body":
    "Bring your own model key, or ignore the agent and use the full Git client. Both are first-class.",
  "features.actions.title": "GitHub Actions",
  "features.actions.body":
    "Follow runs live, cancel, re-run a run or a single job, dispatch workflows, read artifacts and logs, and approve deployments.",
  "features.releases.title": "Tags and releases",
  "features.releases.body":
    "Draft, review and publish releases in one place, with the tag's workflow status right beside it.",
  "features.bilingual.title": "Bilingual by design",
  "features.bilingual.body":
    "English and Arabic with true right-to-left layouts — not a mirrored afterthought.",
  "features.theme.title": "Your theme",
  "features.theme.body":
    "Light and dark, neutral and accent palettes, and a compact density made for desktop work.",
  "features.keychain.title": "Tokens in the keychain",
  "features.keychain.body":
    "GitHub credentials live in the operating system keychain. The model never sees them.",

  "shots.eyebrow": "Screenshots",
  "shots.title": "Built for real work.",
  "shots.lead": "A desktop app, not a web dashboard in a frame.",
  "shots.changes.tab": "Changes",
  "shots.changes.caption":
    "Stage files, read diffs side by side, and write a commit message without leaving the screen.",
  "shots.history.tab": "History",
  "shots.history.caption":
    "Browse commits, branches and tags. Open any commit to see what changed.",
  "shots.status.tab": "Git status",
  "shots.status.caption":
    "Branches, ahead and behind counts, and the exact state of the working tree at a glance.",
  "shots.arabic.tab": "العربية",
  "shots.arabic.caption":
    "The same interface in Arabic, laid out right to left from the ground up.",
  "shots.alt.changes": "Gitwright Changes tab with file list and diff",
  "shots.alt.history": "Gitwright History tab with commits, branches and tags",
  "shots.alt.status": "Gitwright repository status and branch overview",
  "shots.alt.arabic": "Gitwright interface in Arabic with right-to-left layout",

  "security.eyebrow": "Security model",
  "security.title": "The agent can plan. Only you can run.",
  "security.lead":
    "Gitwright does not hand a model a shell. It translates intent into a fixed list of Git operations, and every operation is visible before it executes.",
  "security.closed.title": "Closed action set",
  "security.closed.body":
    "The agent chooses from known Git operations. It cannot run arbitrary commands.",
  "security.review.title": "Plan review",
  "security.review.body":
    "Each step shows the command, the branch, and the files involved.",
  "security.local.title": "Local execution",
  "security.local.body":
    "git runs on your machine, with your identity and your configuration.",
  "security.tokens.title": "No token in prompts",
  "security.tokens.body":
    "GitHub credentials stay in the OS keychain and are never sent to the model.",
  "security.card.title": "Proposed plan",
  "security.card.branch": "feat/actions-panel",
  "security.card.note": "4 actions · needs approval",
  "security.card.approve": "Approve & run",
  "security.card.cancel": "Cancel",
  "security.card.approved": "Plan approved — ready to run",
  "security.card.demo": "Preview — nothing will run",
  "security.card.tag": "Will run on your machine",

  "download.eyebrow": "Download",
  "download.title": "Get Gitwright.",
  "download.lead":
    "Free and open source. Pick the build for your system, or take the latest release from GitHub.",
  "download.detected": "Detected for you",
  "download.detectedBody": "The latest release for {os}.",
  "download.button": "Download for {os}",
  "download.all": "All platforms",
  "download.linux": "Linux",
  "download.linuxBody": "AppImage and .deb, x86_64.",
  "download.windows": "Windows",
  "download.windowsBody": "Installer for x86_64.",
  "download.macos": "macOS",
  "download.macosBody": "Apple Silicon and Intel.",
  "download.releases": "All releases",
  "download.note":
    "Builds are not signed yet, so your OS may ask for confirmation on first launch.",
  "download.requirements": "Requires git · Tauri 2 desktop app",

  "faq.eyebrow": "FAQ",
  "faq.title": "Questions, answered.",
  "faq.agent.q": "Does Gitwright need an AI key?",
  "faq.agent.a":
    "No. The Agent is optional. Without a key, Gitwright still works as a complete Git client with history, diffs, branches, merges, remotes and GitHub Actions.",
  "faq.providers.q": "Which Git providers are supported?",
  "faq.providers.a":
    "GitHub today, including pull requests, releases and Actions. GitLab is planned. Local repositories work without any account.",
  "faq.privacy.q": "Does my code leave my machine?",
  "faq.privacy.a":
    "Git commands run locally. If you use the agent, only the request you write is sent to the model provider you configured; credentials and repository contents are not attached automatically.",
  "faq.free.q": "Is it free?",
  "faq.free.a":
    "Yes. Gitwright is open source under the MIT license. You can build it yourself or download a release.",
  "faq.warning.q": "Why does my OS warn me before launching?",
  "faq.warning.a":
    "The current builds are not code-signed or notarized. The warning is expected; verify the download against the GitHub release page.",
  "faq.platforms.q": "Which platforms are supported?",
  "faq.platforms.a":
    "Linux, Windows and macOS. The app is built with Tauri 2, so it uses the system webview and stays small.",

  "footer.tagline": "Git with a plan you can review.",
  "footer.product": "Product",
  "footer.project": "Project",
  "footer.features": "Features",
  "footer.screenshots": "Screenshots",
  "footer.download": "Download",
  "footer.faq": "FAQ",
  "footer.github": "GitHub",
  "footer.issues": "Issues",
  "footer.releases": "Releases",
  "footer.license": "MIT license",
  "footer.note": "Built with Tauri, Rust and React. Released under the MIT license.",
  "footer.rights": "© 2026 ChaairSoft",
  "footer.status": "Under active development — report a bug",

  "common.newTab": "opens in a new tab",
} as const;

export type MessageKey = keyof typeof en;

const ar: Record<MessageKey, string> = {
  "meta.title": "Gitwright — Git بخطة تراجعها قبل التنفيذ",

  "banner.text": "Gitwright قيد التطوير النشط.",
  "banner.link": "أبلغ عن خطأ أو اطلب ميزة",

  "nav.features": "الميزات",
  "nav.screenshots": "لقطات الشاشة",
  "nav.security": "الأمان",
  "nav.download": "التنزيل",
  "nav.faq": "الأسئلة",
  "nav.github": "GitHub",
  "nav.star": "أضف نجمة",

  "theme.toLight": "التبديل إلى الوضع الفاتح",
  "theme.toDark": "التبديل إلى الوضع الداكن",
  "lang.switch": "English",
  "lang.switchAria": "التبديل إلى الإنجليزية",
  "menu.open": "افتح القائمة",
  "menu.close": "أغلق القائمة",

  "hero.badge": "مفتوح المصدر · MIT",
  "hero.titleLead": "Git بخطة",
  "hero.titleAccent": "تراجعها قبل التنفيذ.",
  "hero.lead":
    "صِف سير العمل الذي تريده، راجع كل خطوة، ثم نفّذها على git الحقيقي. الوكيل اختياري — Gitwright تطبيق Git كامل بحد ذاته.",
  "hero.download": "نزّل مجانًا",
  "hero.github": "اعرضه على GitHub",
  "hero.note": "Linux · Windows · macOS",
  "hero.imageAlt":
    "Gitwright يعرض مستودعًا مع ملفات معدّلة وفروقات ومحرّر رسالة commit.",
  "hero.window": "Gitwright — chaairsoft/gitwright",

  "steps.eyebrow": "كيف يعمل",
  "steps.title": "ثلاث خطوات. بلا مفاجآت.",
  "steps.lead":
    "الوكيل يقترح، والتطبيق ينفّذ. تبقى أنت المتحكم في كل أمر.",
  "steps.one.title": "صِف",
  "steps.one.body":
    "قل ما تريده بلغة عادية: commit، إنشاء فرع، merge، rebase، أو فتح pull request.",
  "steps.two.title": "راجع",
  "steps.two.body":
    "يحوّله Gitwright إلى مجموعة محددة من عمليات Git ويعرض الخطة بالضبط. لا شيء نُفّذ بعد.",
  "steps.three.title": "نفّذ",
  "steps.three.body":
    "وافق على الخطة لتُنفّذ محليًا على git الحقيقي. الناتج مستودع عادي.",

  "features.eyebrow": "الميزات",
  "features.title": "تطبيق Git حقيقي، مع وكيل فوقه.",
  "features.lead":
    "كل شيء يعمل بدون مفتاح نموذج. الوكيل يوفّر الكتابة فقط.",
  "features.review.title": "المراجعة قبل التنفيذ",
  "features.review.body":
    "كل خطة تُعرض خطوة بخطوة. لا شيء يمس مستودعك قبل موافقتك.",
  "features.local.title": "git حقيقي، محلي أولًا",
  "features.local.body":
    "الـcommits والفروع والدمج وإعادة الأساس والـremotes تعمل عبر git الخاص بك. كودك يبقى على جهازك.",
  "features.optional.title": "الوكيل اختياري",
  "features.optional.body":
    "استخدم مفتاح نموذجك، أو تجاهل الوكيل واستخدم تطبيق Git كاملًا. كلاهما مدعوم.",
  "features.actions.title": "GitHub Actions",
  "features.actions.body":
    "تابع التشغيلات مباشرة، وألغِ، وأعد تشغيل run أو job واحد، وشغّل workflows يدويًا، واقرأ artifacts والسجلات، ووافق على عمليات النشر.",
  "features.releases.title": "الوسوم والإصدارات",
  "features.releases.body":
    "جهّز الإصدارات وراجعها وانشرها في مكان واحد، مع حالة workflow الوسم بجانبها.",
  "features.bilingual.title": "ثنائي اللغة بالتصميم",
  "features.bilingual.body":
    "الإنجليزية والعربية بتخطيط يمين-يسار حقيقي، وليس انعكاسًا لاحقًا.",
  "features.theme.title": "مظهرك",
  "features.theme.body":
    "فاتح وداكن، ولوحات محايدة وألوان مميزة، وكثافة مدمجة مصممة للعمل على سطح المكتب.",
  "features.keychain.title": "الرموز في keychain",
  "features.keychain.body":
    "بيانات اعتماد GitHub تعيش في keychain نظام التشغيل. النموذج لا يراها أبدًا.",

  "shots.eyebrow": "لقطات الشاشة",
  "shots.title": "مصمم لعمل حقيقي.",
  "shots.lead": "تطبيق سطح مكتب، لا لوحة تحكم ويب داخل إطار.",
  "shots.changes.tab": "التغييرات",
  "shots.changes.caption":
    "جهّز الملفات، واقرأ الفروقات جنبًا إلى جنب، واكتب رسالة commit دون مغادرة الشاشة.",
  "shots.history.tab": "السجل",
  "shots.history.caption":
    "تصفح الـcommits والفروع والوسوم. افتح أي commit لترى ما تغيّر.",
  "shots.status.tab": "حالة Git",
  "shots.status.caption":
    "الفروع، وعدد الـcommits قبل وبعد، وحالة مجلد العمل بدقة في لمحة.",
  "shots.arabic.tab": "العربية",
  "shots.arabic.caption":
    "الواجهة نفسها بالعربية، مبنية من اليمين إلى اليسار من الأساس.",
  "shots.alt.changes": "تبويب التغييرات في Gitwright مع قائمة الملفات والفروقات",
  "shots.alt.history": "تبويب السجل في Gitwright مع الـcommits والفروع والوسوم",
  "shots.alt.status": "نظرة عامة على حالة المستودع والفروع في Gitwright",
  "shots.alt.arabic": "واجهة Gitwright بالعربية بتخطيط من اليمين إلى اليسار",

  "security.eyebrow": "نموذج الأمان",
  "security.title": "الوكيل يخطط. وأنت وحدك تنفّذ.",
  "security.lead":
    "Gitwright لا يمنح النموذج shell. بل يحوّل النية إلى قائمة محددة من عمليات Git، وكل عملية مرئية قبل تنفيذها.",
  "security.closed.title": "مجموعة عمليات مغلقة",
  "security.closed.body":
    "الوكيل يختار من عمليات Git معروفة. لا يستطيع تشغيل أوامر عشوائية.",
  "security.review.title": "مراجعة الخطة",
  "security.review.body":
    "كل خطوة تعرض الأمر والفرع والملفات المعنية.",
  "security.local.title": "تنفيذ محلي",
  "security.local.body":
    "git يعمل على جهازك، بهويتك وإعداداتك.",
  "security.tokens.title": "لا رموز في الطلبات",
  "security.tokens.body":
    "بيانات اعتماد GitHub تبقى في keychain النظام ولا تُرسل إلى النموذج.",
  "security.card.title": "الخطة المقترحة",
  "security.card.branch": "feat/actions-panel",
  "security.card.note": "4 عمليات · تحتاج موافقة",
  "security.card.approve": "وافق ونفّذ",
  "security.card.cancel": "إلغاء",
  "security.card.approved": "تمت الموافقة — جاهز للتنفيذ",
  "security.card.demo": "معاينة — لن يُنفّذ شيء",
  "security.card.tag": "ستُنفّذ على جهازك",

  "download.eyebrow": "التنزيل",
  "download.title": "احصل على Gitwright.",
  "download.lead":
    "مجاني ومفتوح المصدر. اختر بناء نظامك، أو خذ أحدث إصدار من GitHub.",
  "download.detected": "مكتشف لجهازك",
  "download.detectedBody": "أحدث إصدار لـ {os}.",
  "download.button": "نزّل لـ {os}",
  "download.all": "كل الأنظمة",
  "download.linux": "Linux",
  "download.linuxBody": "AppImage و.deb، لمعمارية x86_64.",
  "download.windows": "Windows",
  "download.windowsBody": "مثبّت لمعمارية x86_64.",
  "download.macos": "macOS",
  "download.macosBody": "Apple Silicon وIntel.",
  "download.releases": "كل الإصدارات",
  "download.note":
    "البناءات غير موقّعة بعد، لذلك قد يطلب نظامك تأكيدًا عند أول تشغيل.",
  "download.requirements": "يتطلب git · تطبيق سطح مكتب Tauri 2",

  "faq.eyebrow": "الأسئلة الشائعة",
  "faq.title": "أسئلة، وإجابات.",
  "faq.agent.q": "هل يحتاج Gitwright مفتاح AI؟",
  "faq.agent.a":
    "لا. الوكيل اختياري. بدون مفتاح يبقى Gitwright تطبيق Git كاملًا مع السجل والفروقات والفروع والدمج والـremotes وGitHub Actions.",
  "faq.providers.q": "أي مزوّدي Git مدعومون؟",
  "faq.providers.a":
    "GitHub حاليًا، بما في ذلك pull requests والإصدارات وActions. GitLab مخطط له. المستودعات المحلية تعمل بدون أي حساب.",
  "faq.privacy.q": "هل يغادر كودي جهازي؟",
  "faq.privacy.a":
    "أوامر Git تُنفّذ محليًا. إذا استخدمت الوكيل، يُرسل فقط الطلب الذي تكتبه إلى مزوّد النموذج الذي أعددته؛ ولا تُرفق بيانات الاعتماد أو محتويات المستودع تلقائيًا.",
  "faq.free.q": "هل هو مجاني؟",
  "faq.free.a":
    "نعم. Gitwright مفتوح المصدر برخصة MIT. يمكنك بناءه بنفسك أو تنزيل إصدار جاهز.",
  "faq.warning.q": "لماذا يحذّرني نظامي قبل التشغيل؟",
  "faq.warning.a":
    "البناءات الحالية غير موقّعة أو موثّقة. التحذير متوقع؛ تحقق من التنزيل عبر صفحة الإصدار على GitHub.",
  "faq.platforms.q": "أي الأنظمة مدعومة؟",
  "faq.platforms.a":
    "Linux وWindows وmacOS. التطبيق مبني بـTauri 2، لذا يستخدم webview النظام ويبقى صغيرًا.",

  "footer.tagline": "Git بخطة تراجعها قبل التنفيذ.",
  "footer.product": "المنتج",
  "footer.project": "المشروع",
  "footer.features": "الميزات",
  "footer.screenshots": "لقطات الشاشة",
  "footer.download": "التنزيل",
  "footer.faq": "الأسئلة",
  "footer.github": "GitHub",
  "footer.issues": "Issues",
  "footer.releases": "الإصدارات",
  "footer.license": "رخصة MIT",
  "footer.note":
    "مبني بـTauri وRust وReact. منشور تحت رخصة MIT.",
  "footer.rights": "© 2026 ChaairSoft",
  "footer.status": "قيد التطوير النشط — أبلغ عن خطأ",

  "common.newTab": "يفتح في تبويب جديد",
};

const dictionaries: Record<Lang, Record<MessageKey, string>> = { en, ar };

type Translate = (
  key: MessageKey,
  params?: Record<string, string | number>,
) => string;

interface I18nValue {
  lang: Lang;
  dir: "ltr" | "rtl";
  setLang: (lang: Lang) => void;
  t: Translate;
}

const I18nContext = createContext<I18nValue | null>(null);

const STORAGE_KEY = "gitwright-site-lang";

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "ar" || saved === "en") return saved;
  } catch {
    // Private mode can block localStorage; fall back to the browser language.
  }
  return navigator.language.toLowerCase().startsWith("ar") ? "ar" : "en";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = dictionaries[lang]["meta.title"];
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures.
    }
  }, [lang]);

  const t = useCallback<Translate>(
    (key, params) => {
      let text = dictionaries[lang][key] ?? en[key] ?? key;
      if (params) {
        for (const [name, value] of Object.entries(params)) {
          text = text.replaceAll(`{${name}}`, String(value));
        }
      }
      return text;
    },
    [lang],
  );

  const value = useMemo<I18nValue>(
    () => ({ lang, dir: lang === "ar" ? "rtl" : "ltr", setLang, t }),
    [lang, t],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside I18nProvider");
  return value;
}

export type { Translate };
