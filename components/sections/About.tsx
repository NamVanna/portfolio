import Image from "next/image";
import { MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="about-title"
          index="01"
          eyebrow="About me"
          title="Curious about how software works — end to end."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <Reveal className="space-y-5 text-base leading-relaxed text-muted text-pretty sm:text-lg">
            {profile.about.map((paragraph, i) => (
              <p key={i} className={i === 0 ? "text-fg/90" : undefined}>
                {paragraph}
              </p>
            ))}
          </Reveal>

          <div className="space-y-4">
            {profile.avatar ? (
              <Reveal delay={0.05}>
                <figure className="card group relative mx-auto max-w-sm overflow-hidden p-2 lg:max-w-none">
                  <div className="relative aspect-[4/4.3] overflow-hidden rounded-[0.9rem] bg-surface-2">
                    <Image
                      src={profile.avatar}
                      alt={`Portrait of ${profile.name}`}
                      fill
                      sizes="(min-width: 1024px) 400px, 384px"
                      className="object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    {/* Blend the photo's light background into a dark caption scrim (kept dark in both themes so the white caption stays readable). */}
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-[linear-gradient(to_top,rgb(8_9_11)_0%,rgb(8_9_11/0.55)_28%,transparent_55%)]"
                    />
                    <div aria-hidden className="absolute inset-0 rounded-[0.9rem] ring-1 ring-inset ring-white/10" />
                  </div>
                  <figcaption className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-3">
                    <span>
                      <span className="block text-lg font-semibold tracking-tight text-white">{profile.name}</span>
                      <span className="block text-sm text-white/70">{profile.title}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs text-white/85 backdrop-blur">
                      <MapPin className="size-3 text-accent" aria-hidden />
                      {profile.location}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ) : null}

            <Reveal delay={0.1}>
              <dl className="card divide-y divide-line">
                {profile.quickFacts.map((fact) => (
                  <div key={fact.label} className="flex items-baseline justify-between gap-6 px-5 py-4 sm:px-6">
                    <dt className="font-mono text-xs uppercase tracking-[0.08em] text-subtle">{fact.label}</dt>
                    <dd className="text-right text-sm font-medium text-fg">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
