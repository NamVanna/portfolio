export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export const isExternalUrl = (href: string) => /^https?:\/\//i.test(href);
