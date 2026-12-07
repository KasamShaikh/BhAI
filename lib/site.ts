export const SITE_NAME = "Bhai.AI";
export const TAGLINE = "Make AI make sense. Then make something real.";
export const POSITIONING =
  "Your friendly AI companion to understand artificial intelligence, explore new tools, build practical projects and develop skills for the AI era.";

// GitHub Pages serves this site from a repository sub-path.
export const BASE_PATH = "/BhAI";
export const SITE_URL = "https://kasamshaikh.github.io/BhAI";

export const nav = [
  { label: "Home", href: "/" },
  { label: "Learn", href: "/learn/" },
  { label: "Ask Bhai", href: "/ask/" },
  { label: "Build", href: "/build/" },
  { label: "Grow", href: "/grow/" },
  { label: "About", href: "/about/" },
] as const;

export const assetPath = (path: string) => `${BASE_PATH}${path}`;
