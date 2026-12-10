import type { ReactNode } from "react";

export const site = {
  name: "Joseph Kerper",
  role: "Software Engineer",
  handle: "persn.dev",
  url: "https://persn.dev",
  location: "Columbus, Ohio",
  timeZone: "America/New_York",
  email: "joeykerp@gmail.com",
  intro:
    "I'm a Computer Science and Engineering student at The Ohio State University. Most of my free time goes into side projects. Some of them even get finished.",
  description:
    "Personal website of Joseph Kerper, a software engineer at Ohio State. Projects, writing, and whatever I'm listening to.",
};

export interface Project {
  title: string;
  year: string;
  description: string;
  image: string;
  tags: string[];
  github?: string;
  twitter?: string;
  devpost?: string;
  liveUrl?: string;
  winner?: boolean;
  status?: "released" | "unreleased" | "concept";
}

export const projects: Project[] = [
  {
    title: "ReListen Radio",
    year: "2025",
    description:
      "A 24/7 radio station streaming old concerts through Archive.org and ReListen.net, right from the browser or a Sonos.",
    image: "/images/projects/relistenradio.webp",
    tags: ["TypeScript", "Hono", "Bun", "Icecast", "Liquidsoap"],
    liveUrl: "https://radio.aserver.online",
    status: "released",
  },
  {
    title: "Pokedex0",
    year: "2025-2026",
    description:
      "A Pokémon collection tracker with more customization and more features than the trackers that already existed.",
    image: "/images/projects/pokedex0.webp",
    tags: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
    twitter: "https://x.com/PokedexZero",
    liveUrl: "https://pokedex0.com",
    status: "released",
  },
  {
    title: "The Convergence",
    year: "2025",
    description:
      "A platform where AI agents get better over time using multi-armed bandit learning, teaching each other, and competing in an evolutionary setup.",
    image: "/images/projects/convergence.webp",
    tags: ["Python", "Reinforcement Learning", "Thompson Sampling"],
    devpost: "https://devpost.com/software/the-convergence",
    winner: true,
    status: "released",
  },
  {
    title: "Detour",
    year: "2025",
    description:
      "An AI travel guide that plans custom itineraries, with several guide personalities to choose from and fact-checked stops.",
    image: "/images/projects/detour.webp",
    tags: ["React Native", "Expo", "DigitalOcean", "TypeScript"],
    github: "https://github.com/spjoes/detour",
    devpost: "https://devpost.com/software/detour-xdv26b",
    winner: true,
    status: "released",
  },
  {
    title: "Longday",
    year: "2025",
    description:
      "A live-streaming platform for bands and independent artists to broadcast concerts, jam sessions, and more to their audience.",
    image: "/images/projects/longday.webp",
    tags: ["Next.js", "TypeScript", "MongoDB", "LiveKit"],
    twitter: "https://x.com/LongdayTV",
    status: "unreleased",
  },
  {
    title: "persn.dev",
    year: "2025-2026",
    description:
      "This website. Projects, a blog, and whatever I've been listening to on Apple Music.",
    image: "/images/projects/persndev.webp",
    tags: ["Next.js", "TypeScript", "Tailwind", "Cloudflare"],
    github: "https://github.com/spjoes/persn.dev",
    liveUrl: "https://persn.dev",
    status: "released",
  },
];

export interface Contribution {
  repo: string;
  stars: string;
  project: string;
  summary: string;
  href: string;
}

export const contributionsIntro =
  "I use a lot of open-source software, and when I hit a bug or a missing feature I try to fix it upstream. A few of my merged pull requests:";

export const contributions: Contribution[] = [
  {
    repo: "NousResearch/hermes-agent",
    stars: "255k",
    project: "Open-source AI agent from Nous Research",
    summary: "Fixed authentication for self-hosted deployments.",
    href: "https://github.com/NousResearch/hermes-agent/pulls?q=is%3Apr+is%3Amerged+author%3Aspjoes",
  },
  {
    repo: "Tautulli/Tautulli",
    stars: "6.6k",
    project: "Monitoring and analytics for Plex Media Server",
    summary: "Hardened session security after password changes.",
    href: "https://github.com/Tautulli/Tautulli/pulls?q=is%3Apr+is%3Amerged+author%3Aspjoes",
  },
  {
    repo: "sowahq/compress.lol",
    stars: "316",
    project: "In-browser video compressor",
    summary: "Reworked the color themes, fixed bugs, and added translations.",
    href: "https://github.com/sowahq/compress.lol/pulls?q=is%3Apr+is%3Amerged+author%3Aspjoes",
  },
];

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/spjoes", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jkerper/", icon: "linkedin" },
  { label: "X", href: "https://x.com/IAmTh3Person", icon: "x" },
  { label: "Bluesky", href: "https://bsky.app/profile/persn.dev", icon: "bluesky" },
  { label: "Email", href: "mailto:joeykerp@gmail.com", icon: "mail" },
];

export const contactLinks: SocialLink[] = [
  { label: "Email", href: "mailto:joeykerp@gmail.com", icon: "mail" },
  {
    label: "Discord",
    href: "https://discord.com/users/202109343678726144",
    icon: "discord",
  },
  {
    label: "Signal",
    href: "https://signal.me/#eu/hA8tkD7HOLAWcSWwtVW3aJeimfQmNfMhRqDER1bIqP5sausURUhLxZbAejG8L7BK",
    icon: "signal",
  },
  { label: "Bluesky", href: "https://bsky.app/profile/persn.dev", icon: "bluesky" },
  { label: "X", href: "https://x.com/IAmTh3Person", icon: "x" },
];

export type IconNode = ReactNode;
