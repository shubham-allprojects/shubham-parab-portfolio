export const navigationItems = [
  { href: "/#home", id: "home", label: "Home" },
  { href: "/#about", id: "about", label: "About" },
  { href: "/#skills", id: "skills", label: "Skills" },
  { href: "/#experience", id: "experience", label: "Experience" },
  { href: "/#projects", id: "projects", label: "Projects" },
  { href: "/#architecture", id: "architecture", label: "Architecture" },
  { href: "/#contact", id: "contact", label: "Contact" },
] as const;

export type NavigationId = (typeof navigationItems)[number]["id"];

export const navigationIds = navigationItems.map((item) => item.id);

export function isNavigationId(value: string): value is NavigationId {
  return navigationIds.includes(value as NavigationId);
}

export function getNavigationItem(id: NavigationId) {
  return navigationItems.find((item) => item.id === id) ?? navigationItems[0];
}

export function parseSectionHref(href: string): NavigationId | null {
  const hashIndex = href.indexOf("#");
  if (hashIndex === -1) {
    return null;
  }

  const path = href.slice(0, hashIndex);
  if (path && path !== "/") {
    return null;
  }

  const id = href.slice(hashIndex + 1);
  return isNavigationId(id) ? id : null;
}

export function readHashSection(hash = ""): NavigationId | null {
  const id = hash.replace(/^#/, "");
  return isNavigationId(id) ? id : null;
}
