export const APP_VERSION = "0.2.4";

export const LINKS = {
  repo: "https://github.com/chaairsoft/gitwright",
  issues: "https://github.com/chaairsoft/gitwright/issues/new/choose",
  releases: "https://github.com/chaairsoft/gitwright/releases/latest",
  allReleases: "https://github.com/chaairsoft/gitwright/releases",
  license: "https://github.com/chaairsoft/gitwright/blob/main/LICENSE",
  readme: "https://github.com/chaairsoft/gitwright#readme",
} as const;

export type OS = "linux" | "windows" | "macos";

export function detectOS(): OS {
  const agent = navigator.userAgent.toLowerCase();
  if (agent.includes("win")) return "windows";
  if (agent.includes("mac")) return "macos";
  return "linux";
}

export function osLabel(os: OS) {
  if (os === "windows") return "Windows";
  if (os === "macos") return "macOS";
  return "Linux";
}
