export interface NavItem {
  id: string;
  label: string;
}

/** Section ids must match the `id` attribute on each section element. */
export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Learning Journey" },
  { id: "contact", label: "Contact" },
];

export const sectionHref = (id: string) => `/#${id}`;
