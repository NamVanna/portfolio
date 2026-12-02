import { ArrowRight, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { getCv } from "@/lib/cv";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { CvButton } from "@/components/ui/CvButton";
import { Reveal } from "@/components/ui/Reveal";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { SystemDiagram } from "@/components/visuals/SystemDiagram";
import { RequestLog } from "@/components/visuals/RequestLog";
import { Typewriter } from "@/components/ui/Typewriter";
import { HeroHeading } from "./HeroHeading";

export function Hero() {
  const cv = getCv();

  return (
    <section id="home" aria-label="Introduction" className="relative isolate pb-20 pt-28 sm:pt-36 lg:pb-28 lg:pt-44">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="aurora left-[-10%] top-[10%] h-72 w-72 bg-accent/15 sm:h-96 sm:w-96" />
        <div className="aurora right-[-5%] top-[30%] h-64 w-80 bg-cyan-400/10 [animation-delay:-6s] [animation-duration:22s]" />
        <div className="aurora bottom-0 left-[35%] h-56 w-56 bg-emerald-300/10 [animation-delay:-12s]" />
      </div>
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div>
          <div className="flex items-center gap-4">
            <Avatar size={64} />
            <div className="text-sm">
              <p className="font-medium text-fg">{profile.status}</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-muted">
                <MapPin className="size-3.5 text-accent" aria-hidden />
                {profile.location}
              </p>
            </div>
          </div>

          <HeroHeading name={profile.name} />

          <Reveal delay={0.45} y={10}>
            <p className="mt-5 text-xl font-medium text-fg/90 sm:text-2xl">{profile.title}</p>
            <p className="mt-2 flex h-6 items-center gap-2 font-mono text-[0.8125rem] text-muted sm:text-sm">
              <span className="text-accent" aria-hidden>
                &gt;
              </span>
              <span className="sr-only">Focus areas: </span>
              <Typewriter phrases={profile.rotatingFocus} />
            </p>
          </Reveal>

          <Reveal delay={0.6} y={10}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted text-pretty sm:text-lg">
              {profile.heroIntro}
            </p>
          </Reveal>

          <Reveal delay={0.75} y={10} className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="/#contact">
              Contact Me
              <ArrowRight aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
            <CvButton cv={cv} />
          </Reveal>

          <Reveal delay={0.85} y={10}>
            <SocialIcons className="mt-8" />
          </Reveal>
        </div>

        <Reveal delay={0.1} y={20}>
          <div className="card overflow-hidden animate-[float-y_7s_ease-in-out_infinite] shadow-[0_30px_80px_-30px_rgb(var(--accent-rgb)/0.25)]">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <div className="flex items-center gap-1.5" aria-hidden>
                <span className="size-2.5 rounded-full bg-tint/10" />
                <span className="size-2.5 rounded-full bg-tint/10" />
                <span className="size-2.5 rounded-full bg-tint/10" />
              </div>
              <p className="font-mono text-[11px] text-subtle">system-overview.ts</p>
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-accent">
                <span className="size-1.5 rounded-full bg-accent shadow-[0_0_8px_rgb(var(--accent-rgb))]" aria-hidden />
                live
              </span>
            </div>
            <div className="px-3 pb-2 pt-4 sm:px-5">
              <SystemDiagram />
            </div>
            <div className="border-t border-line bg-shade/20 px-4 py-3 sm:px-5">
              <RequestLog />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
