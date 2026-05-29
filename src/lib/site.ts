/**
 * Central place for site-wide constants.
 *
 * The URLs below are intentional placeholders — swap them when you're ready to
 * publish this portfolio piece. They render as visible "#" / TODO links in the
 * footer so it's obvious nothing live is wired up yet.
 */
export const site = {
  name: "Mellow",
  tagline: "Track your mood. Find your flow.",
  description:
    "Mellow helps you understand your energy, mood, and focus patterns — without turning self-care into another task.",

  // TODO: replace with the real GitHub repository URL before publishing.
  githubUrl: "https://github.com/DeridDaniil/mellow",

  // TODO: replace with the deployed demo URL once the project is hosted.
  // Kept as "#" so it stays an obvious placeholder, not a "live" link.
  liveDemoUrl: "https://mellow-tawny.vercel.app/",
};

/** In-page section anchors used across the header & footer. */
export const sectionLinks = [
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Privacy", href: "/#privacy" },
  { label: "FAQ", href: "/#faq" },
] as const;
