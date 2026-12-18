export type PageRoute =
  | "/"
  | "/studio"
  | "/how-it-works"
  | "/inspiration"
  | "/impact"
  | "/about";

export const PAGE_ROUTES: Record<PageRoute, { title: string; label: string }> = {
  "/": { title: "ReLife AI — Don't Throw It. Transform It.", label: "Home" },
  "/studio": { title: "AI Transformation Studio — ReLife AI", label: "AI Studio" },
  "/how-it-works": { title: "How It Works & Showcase — ReLife AI", label: "How It Works" },
  "/inspiration": { title: "Creative Inspiration — ReLife AI", label: "Inspiration" },
  "/impact": { title: "Eco Impact Dashboard — ReLife AI", label: "Eco Impact" },
  "/about": { title: "About ReLife AI", label: "About" },
};

export function normalizeRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean in PAGE_ROUTES) {
    return clean as PageRoute;
  }
  return "/";
}
