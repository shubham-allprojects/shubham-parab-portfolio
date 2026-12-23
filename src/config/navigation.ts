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
