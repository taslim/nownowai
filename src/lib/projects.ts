export type ProjectStatus = "active" | "inactive";

export interface Project {
  title: string;
  description: string;
  status: ProjectStatus;
  slug: string | null; // If internal, route to /{slug}
  live: string | null; // If external, link here
  github: string | null; // Repo-only projects link here when there's no slug or live site
  tags: string[];
}

export interface ProjectGroup {
  status: ProjectStatus;
  heading: string | null;
}

export const projectGroups: readonly ProjectGroup[] = [
  { status: "active", heading: null },
  { status: "inactive", heading: "Not actively supporting" },
];

export function projectHref(project: Project): string {
  if (project.slug) return `/${project.slug}`;
  return project.live ?? project.github ?? "#";
}

export function isRepoOnly(project: Project): boolean {
  return (
    project.slug === null && project.live === null && project.github !== null
  );
}

export const projects: Project[] = [
  {
    title: "ArticleSound",
    description: "Turn your articles into natural-sounding audio",
    status: "active",
    slug: null,
    live: "https://www.articlesound.app",
    github: null,
    tags: ["audio", "tts", "ai"],
  },
  {
    title: "WordsPal",
    description: "Your companion for physical word games",
    status: "active",
    slug: null,
    live: "https://www.wordspal.app",
    github: null,
    tags: ["tool", "utility", "game"],
  },
  {
    title: "NanoClaw Executive Assistant",
    description: "Google Workspace Executive Assistant flavor for NanoClaw",
    status: "active",
    slug: null,
    live: null,
    github: "https://github.com/taslim/nanoclaw-gws-ea",
    tags: ["ai", "agent", "claude", "workspace"],
  },
  {
    title: "CalSync",
    description:
      "Mirror personal calendar events as private holds on your work calendar",
    status: "active",
    slug: null,
    live: null,
    github: "https://github.com/taslim/calsync",
    tags: ["tool", "utility", "calendar"],
  },
  {
    title: "Roadgames",
    description: "Party games for road trips",
    status: "inactive",
    slug: null,
    live: "https://www.roadgames.app",
    github: null,
    tags: ["game", "party", "travel"],
  },
  {
    title: "Synon",
    description: "Daily synonym word game",
    status: "inactive",
    slug: null,
    live: "https://www.synon.app",
    github: null,
    tags: ["game", "word", "synonym"],
  },
  {
    title: "SnapNSplit",
    description: "Split bills effortlessly with friends",
    status: "inactive",
    slug: null,
    live: "https://snapnsplit.com",
    github: null,
    tags: ["tool", "utility", "finance"],
  },
  {
    title: "Convo Sparks",
    description:
      "Conversation topics that spark connection, reflection, and joy",
    status: "inactive",
    slug: null,
    live: "https://convosparks.com",
    github: null,
    tags: [],
  },
  {
    title: "JointFlow",
    description: "Month-to-month household finance reconciliation for couples",
    status: "inactive",
    slug: null,
    live: "https://www.jointflow.io",
    github: null,
    tags: ["tool", "utility", "finance"],
  },
  {
    title: "Tip Calculator",
    description: "Calculate tips from your bill",
    status: "inactive",
    slug: "tip",
    live: null,
    github: null,
    tags: ["tool", "utility"],
  },
  {
    title: "Prompts Library",
    description: "Collection of resuable AI prompts and rules",
    status: "inactive",
    slug: null,
    live: "https://prompts.nownow.ai",
    github: "https://github.com/taslim/prompts",
    tags: ["tool", "utility", "ai"],
  },
  {
    title: "Words Speller (NATO)",
    description:
      "Spell your name clearly over the phone using NATO phonetic alphabet",
    status: "inactive",
    slug: "spell-name",
    live: null,
    github: null,
    tags: ["tool", "utility"],
  },
  {
    title: "Fortune Cookie",
    description: "Get daily fortune cookies from a single tap",
    status: "inactive",
    slug: "fortune",
    live: null,
    github: null,
    tags: [],
  },
  {
    title: "USPS Mail Alerts Apps Script",
    description:
      "Automatically create Google Tasks reminders based on USPS Informed Delivery emails",
    status: "inactive",
    slug: null,
    live: null,
    github: "https://github.com/taslim/usps-mail-alerts",
    tags: [],
  },
];
