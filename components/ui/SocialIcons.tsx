import { configuredSocials } from "@/data/social-links";
import { cn } from "@/lib/utils";
import { socialIcons } from "./BrandIcons";

/** Row of icon links. Only renders profiles that have a URL configured. */
export function SocialIcons({ className }: { className?: string }) {
  if (configuredSocials.length === 0) return null;

  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {configuredSocials.map((s) => {
        const Icon = socialIcons[s.key];
        return (
          <li key={s.key}>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${s.label} (opens in a new tab)`}
              className="grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:bg-tint/[0.04] hover:text-fg"
            >
              <Icon className="size-4" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
