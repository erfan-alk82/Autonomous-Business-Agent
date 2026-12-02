/** Public links and copy shared by the marketing site, metadata and footer. */

export const SITE_NAME = "Autonomous Business Agent";
export const SITE_DESCRIPTION =
  "An open-source platform where AI agents plan, analyze, and act on business workflows, with human approval for every sensitive action.";

const REPOSITORY_URL = "https://github.com/erfan-alk82/Autonomous-Business-Agent";

export const LINKS = {
  repository: REPOSITORY_URL,
  readme: `${REPOSITORY_URL}#readme`,
  contributing: `${REPOSITORY_URL}/blob/main/CONTRIBUTING.md`,
  security: `${REPOSITORY_URL}/blob/main/SECURITY.md`,
  architecture: `${REPOSITORY_URL}/blob/main/docs/architecture/overview.md`,
  decisions: `${REPOSITORY_URL}/tree/main/docs/decisions`,
  roadmap: `${REPOSITORY_URL}/blob/main/docs/development/roadmap.md`,
  license: `${REPOSITORY_URL}/blob/main/LICENSE`,
} as const;

/** Site origin for absolute URLs in metadata; override per environment. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const MARKETING_NAV = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#safety", label: "Safety" },
  { href: "/#architecture", label: "Architecture" },
  { href: "/#roadmap", label: "Roadmap" },
] as const;
