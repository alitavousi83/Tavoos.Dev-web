export type SocialId = "instagram" | "youtube" | "telegram";

export type Social = {
  id: SocialId;
  name: string;
  handle: string;
  label: string;
  description: string;
  cta: string;
  href: string;
  accent: "ink" | "lime" | "paper";
};

export type Interest = {
  title: string;
  icon: "ai" | "code" | "design" | "product";
  description: string;
};

/**
 * Single source of truth for all personal content.
 * Swap the copy, links and portrait here — no component edits needed.
 */
export const site = {
  brand: "TAVOOS",
  name: "Ali Tavousi",
  nameUpper: "ALI TAVOUSI",
  role: "Independent technologist & product builder",
  headline: "Turning ideas into real experiences.",
  headlineLead: "Turning ideas",
  headlineRest: "into real experiences.",
  description:
    "Exploring technology, building products, and sharing the journey.",
  availability: "Open to collaborations",
  meta: "Based everywhere / Working worldwide",
  url: "https://tavoos.example",
  portrait: "/portrait.jpg",
  portraitAlt: "Portrait of Ali Tavousi",
  socials: [
    {
      id: "instagram",
      name: "Instagram",
      handle: "@tavoos.dev",
      label: "Daily build log",
      description:
        "Behind the scenes, design experiments, and the honest middle of building things.",
      cta: "Follow the journey",
      href: "https://instagram.com/tavoos.dev",
      accent: "ink",
    },
    {
      id: "youtube",
      name: "YouTube",
      handle: "TAVOOS",
      label: "Long-form & tutorials",
      description:
        "Deep dives into technology, product thinking, and the process behind the work.",
      cta: "Watch the channel",
      href: "https://youtube.com/@tavoos",
      accent: "lime",
    },
    {
      id: "telegram",
      name: "Telegram",
      handle: "@Tavoosdev",
      label: "Notes & quick updates",
      description:
        "Raw thoughts, useful links, and the things that don't make it anywhere else.",
      cta: "Join the channel",
      href: "https://t.me/Tavoosdev",
      accent: "paper",
    },
  ] satisfies Social[],
  interests: [
    {
      title: "Artificial Intelligence",
      icon: "ai",
      description:
        "Exploring LLMs, agents, and the tools reshaping how we think and build.",
    },
    {
      title: "Software Development",
      icon: "code",
      description:
        "Turning rough ideas into clean, useful software — from first commit to launch.",
    },
    {
      title: "Product Design",
      icon: "design",
      description:
        "Designing interfaces that feel obvious, human, and a little bit special.",
    },
    {
      title: "Digital Products",
      icon: "product",
      description:
        "Building products people can use, learn from, and hopefully love.",
    },
  ] satisfies Interest[],
  about: {
    title: "A little",
    titleAccent: "about me.",
    paragraphs: [
      "I'm Ali, a technology enthusiast passionate about turning ideas into meaningful digital experiences.",
      "I explore the intersection of technology, AI, software development, and product creation.",
      "This is where I share what I learn, discover, and create along the way.",
    ],
    cardLabel: "Currently",
    cardText:
      "Building at the intersection of AI, software, and product — and documenting the whole process.",
    cardItems: ["Exploring agents", "Shipping digital products", "Sharing the journey"],
  },
  footer: {
    copyright: "TAVOOS © 2026",
    note: "Made with curiosity.",
  },
} as const;

export const navLinks = [
  { href: "#about", label: "About", index: "01" },
  { href: "#focus", label: "Focus", index: "02" },
  { href: "#connect", label: "Connect", index: "03" },
] as const;
