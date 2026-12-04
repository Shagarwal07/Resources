export interface ProjectItem {
  emoji: string;
  title: string;
  year: string;
  description: string;
  tags: string[];
  url: string;
}

export interface TimelineItem {
  period: string;
  role: string;
  place: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Alex Rivera",
    initials: "AR",
    role: "Full-Stack Developer & UI Designer",
    availability: "Open to internships & freelance work",
    tagline:
      "I design and build crisp, accessible web interfaces with thoughtful typography and resilient architecture.",
    ctaPrimary: "View my work",
    ctaSecondary: "Get in touch",
    location: "Jaipur, India",
    email: "alex.rivera@example.dev",
  },
  navLinks: [
    { id: "hero", label: "Home" },
    { id: "projects", label: "Projects" },
    { id: "about", label: "About Me" },
    { id: "contact", label: "Contact" },
  ],
  projects: [
    {
      emoji: "🌤️",
      title: "Skyline Weather Deck",
      year: "2026",
      description: "Forecast dashboard with hourly UV curves, keyboard-first navigation, and offline cache.",
      tags: ["Next.js", "TypeScript", "CSS Grid"],
      url: "https://example.com/skyline",
    },
    {
      emoji: "🧭",
      title: "Compass Route Planner",
      year: "2026",
      description: "Accessible campus wayfinding tool built around semantic landmarks and live transit ETAs.",
      tags: ["React 19", "Tailwind", "ARIA"],
      url: "https://example.com/compass",
    },
    {
      emoji: "🗂️",
      title: "Shelf Notes Vault",
      year: "2025",
      description: "Markdown study notebook featuring instant tag filtering and clean print stylesheets.",
      tags: ["HTML5", "CSS3", "LocalStorage"],
      url: "https://example.com/shelf",
    },
    {
      emoji: "📊",
      title: "Pulse API Monitor",
      year: "2025",
      description: "Lightweight latency tracker visualizing p95 response times across regional endpoints.",
      tags: ["Node.js", "Express", "REST"],
      url: "https://example.com/pulse",
    },
    {
      emoji: "🎨",
      title: "Tint Contrast Studio",
      year: "2025",
      description: "WCAG contrast checker for glassmorphic surfaces over dynamic gradient backdrops.",
      tags: ["Design Systems", "Color", "A11y"],
      url: "https://example.com/tint",
    },
    {
      emoji: "⚡",
      title: "QuickForm Validator",
      year: "2024",
      description: "Zero-dependency validation helper announcing field errors cleanly to screen readers.",
      tags: ["TypeScript", "Forms", "Testing"],
      url: "https://example.com/quickform",
    },
  ] satisfies ProjectItem[],
  about: {
    heading: "About Me",
    badge: "B.Tech CSE • Final Year",
    bio: [
      "I focus on building web applications that feel effortless on both a 320 px phone screen and a 1440 px desktop monitor. Clean semantic HTML and predictable keyboard navigation sit at the foundation of every component I ship.",
      "Outside coursework, I enjoy turning complex developer workflows into uncluttered interfaces and writing reusable TypeScript utilities.",
    ],
    skills: [
      "HTML5 & Semantic ARIA",
      "CSS3 & Tailwind CSS",
      "TypeScript",
      "React 19 & Next.js",
      "Node.js & Express",
      "MongoDB",
    ],
    timeline: [
      { period: "2025 – Present", role: "Frontend Engineering Intern", place: "Harbour Digital Labs" },
      { period: "2024 – 2025", role: "Open-Source UI Contributor", place: "Campus Developer Club" },
      { period: "2023 – 2027", role: "B.Tech Computer Science", place: "JECRC University" },
    ] satisfies TimelineItem[],
  },
  contact: {
    heading: "Contact",
    intro: "Have a project idea, internship opportunity, or feedback on a build? Send a quick note below.",
    details: [
      { label: "Email", value: "alex.rivera@example.dev" },
      { label: "Location", value: "Jaipur, India (IST)" },
      { label: "Availability", value: "Mon – Fri • Replies within 24h" },
    ],
  },
} as const;
