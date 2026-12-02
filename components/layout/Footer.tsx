import Link from "next/link";
import { Mail } from "lucide-react";
import { navItems, sectionHref } from "@/data/navigation";
import { profile } from "@/data/profile";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { BackToTop } from "./BackToTop";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/#home" className="inline-flex items-center gap-2.5 rounded-lg">
            <span className="grid size-8 place-items-center rounded-lg border border-line-strong bg-surface-2 font-mono text-xs font-semibold text-accent">
              {profile.initials}
            </span>
            <span className="font-semibold tracking-tight">
              {profile.name}
              <span className="text-accent">.</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{profile.brandLine}</p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-5 inline-flex items-center gap-2 text-sm text-fg transition-colors hover:text-accent"
          >
            <Mail className="size-4 text-accent" aria-hidden />
            {profile.email}
          </a>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-subtle">Navigate</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm md:grid-cols-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link href={sectionHref(item.id)} className="text-muted transition-colors hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-subtle">Connect</h2>
          <SocialIcons className="mt-4" />
          <p className="mt-4 text-sm text-muted">Based in {profile.location}.</p>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col-reverse items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
          <p className="text-xs text-subtle">
            © {year} {profile.name}. All rights reserved.
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
