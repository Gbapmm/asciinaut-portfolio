// ─── Everything personal lives here ───────────────────────────────
// Edit this file to make the template yours. Leave a link empty ("") to hide it.
export const SITE = {
  url: "https://example.com",        // where the site is deployed (used for canonical + social tags)
  domain: "example.com",             // projects link to https://<slug>.<domain> by default
  name: "Jane Doe",                  // big title in the hero: <Jane Doe_/>
  fullName: "Jane Doe",              // footer + page title
  logo: "jane",                      // top-left nav text
  title: "Jane Doe — Developer",     // browser tab / search result title
  subtitle: "Full-stack",            // hero line, first part
  subtitleDim: "developer",          // hero line, dimmed part
  description: "Full-stack web developer building things for the web.",
  email: "hello@example.com",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/in/",
};

// Headings and nav labels, in case you want another language or wording.
export const LABELS = {
  projects: "Projects",
  tech: "Tech Stack",
  contact: "Contact",
  visit: "Visit",
  code: "Code",
  copyHint: "Click to copy",
  copied: "Email copied to clipboard",
};

export const TECHNOLOGIES = [
  "TypeScript", "JavaScript", "Astro", "React", "Node.js", "Python", "SQL", "Linux",
];

// ─── Projects: each one lives on its own subdomain ────────────────
// The "Visit" link points to https://<slug>.<SITE.domain> unless you set `url`.
// It is only clickable when status is "live".
export type Project = {
  slug: string;
  name: string;
  description: string;
  stack: string[];
  status: "live" | "wip" | "soon";
  repo?: string;                      // source code link (hidden when empty)
  url?: string;                       // override if the project is not on a subdomain
};

export const PROJECTS: Project[] = [
  {
    slug: "notes",
    name: "Markdown Notes",
    description: "A fast, offline-first notes app with Markdown preview.",
    stack: ["TypeScript", "React"],
    status: "live",
    repo: "https://github.com/",
  },
  {
    slug: "tickets",
    name: "Ticket Desk",
    description: "Support ticket tracker with roles, comments and email alerts.",
    stack: ["Node.js", "SQL"],
    status: "wip",
  },
  {
    slug: "blog",
    name: "Dev Blog",
    description: "Notes and write-ups about things I build and learn.",
    stack: ["Astro"],
    status: "soon",
    url: "https://example.com/blog",
  },
  {
    slug: "weather",
    name: "Weather Dashboard",
    description: "City forecasts with hourly charts and saved locations.",
    stack: ["JavaScript", "Astro"],
    status: "live",
    repo: "https://github.com/",
  },
  {
    slug: "shortener",
    name: "Link Shortener",
    description: "Tiny URL shortener with click stats and custom aliases.",
    stack: ["Python", "SQL", "Linux"],
    status: "soon",
  },
];

export const projectUrl = (p: Project) => p.url ?? `https://${p.slug}.${SITE.domain}`;
export const STATUS_LABEL = { live: "live", wip: "in progress", soon: "coming soon" } as const;
