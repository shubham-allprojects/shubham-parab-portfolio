import Image from "next/image";
import { siteConfig } from "@/config/site";

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[21.5rem] sm:max-w-[24rem] lg:ml-auto lg:mr-0 lg:max-w-[27rem]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-10 -inset-y-8 rounded-[3rem] bg-[radial-gradient(circle_at_50%_22%,rgba(249,115,22,0.3),transparent_64%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-5 top-8 hidden h-[78%] w-px bg-gradient-to-b from-accent/0 via-accent/70 to-accent/0 lg:block"
      />

      <div className="relative rounded-[1.7rem] bg-[linear-gradient(165deg,rgba(249,115,22,0.95),rgba(249,115,22,0.16)_38%,rgba(255,255,255,0.08))] p-px shadow-[var(--shadow)]">
        <figure className="overflow-hidden rounded-[1.64rem] bg-surface">
          <div className="relative aspect-[4/5] bg-bg-secondary">
            <Image
              src={siteConfig.profileImage}
              alt="Portrait of Shubham Parab"
              fill
              preload
              fetchPriority="high"
              className="object-cover object-[center_12%]"
              sizes="(max-width: 640px) 84vw, 432px"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_24%,transparent_48%,rgba(9,9,11,0.38)_100%)]"
            />
          </div>
          <figcaption className="flex items-end justify-between gap-3 border-t border-border bg-surface px-4 py-4">
            <div>
              <p className="text-sm font-semibold tracking-tight text-text">
                {siteConfig.name}
              </p>
              <p className="mt-0.5 text-xs text-text-muted">Full Stack Engineer</p>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
              India
            </p>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
