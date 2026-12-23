import { ThemeImage } from "@/components/shared/theme-image";
import { siteConfig } from "@/config/site";

export function HeroVisual() {
  return (
    <div className="hero-visual relative mx-auto w-full max-w-[28rem] lg:ml-auto lg:mr-0 lg:max-w-[32rem]">
      <div
        aria-hidden="true"
        className="glow-drift pointer-events-none absolute -inset-x-8 -inset-y-6 rounded-[3rem] bg-[radial-gradient(circle_at_50%_42%,rgba(249,115,22,0.28),transparent_66%)]"
      />
      <figure className="relative">
        <div className="illustration-mask">
          <div className="float-slow">
            <ThemeImage
              asset={siteConfig.visuals.heroComposition}
              alt="Abstract illustration of layered interface, service, data, and infrastructure forms"
              width={1024}
              height={1024}
              preload
              fetchPriority="high"
              className="illustration-blend h-auto w-full object-contain"
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 70vw, 512px"
            />
          </div>
        </div>
        <figcaption className="mt-3 text-center text-xs tracking-wide text-text-muted">
          Interface, services, data, and infrastructure
        </figcaption>
      </figure>
    </div>
  );
}
