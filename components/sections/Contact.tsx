import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social-links";
import { socialIcons } from "@/components/ui/BrandIcons";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-28">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              id="contact-title"
              index="07"
              eyebrow="Contact"
              title="Let's Build Something Great Together."
              description="I'm always interested in learning, discussing technology, and connecting with people who enjoy building meaningful software."
            />

            <Reveal delay={0.05}>
              <ul className="mt-10 divide-y divide-line border-y border-line">
                <ContactRow
                  icon={<Mail className="size-4" aria-hidden />}
                  label="Email"
                  value={profile.email}
                  href={`mailto:${profile.email}`}
                />
                {socialLinks.map((s) => {
                  const Icon = socialIcons[s.key];
                  return (
                    <ContactRow
                      key={s.key}
                      icon={<Icon className="size-4" />}
                      label={s.label}
                      value={s.handle}
                      href={s.url || undefined}
                      external
                    />
                  );
                })}
                <ContactRow icon={<MapPin className="size-4" aria-hidden />} label="Location" value={profile.location} />
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:pt-2">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  external = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <>
      <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-accent">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-subtle">{label}</span>
        <span className="block truncate text-[0.9375rem] text-fg">{value}</span>
      </span>
      {href ? (
        <ArrowUpRight
          className="size-4 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          aria-hidden
        />
      ) : null}
    </>
  );

  return (
    <li>
      {href ? (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="group flex items-center gap-4 py-4 transition-colors hover:bg-tint/[0.02]"
        >
          {content}
          {external ? <span className="sr-only">(opens in a new tab)</span> : null}
        </a>
      ) : (
        <div className="flex items-center gap-4 py-4">{content}</div>
      )}
    </li>
  );
}
