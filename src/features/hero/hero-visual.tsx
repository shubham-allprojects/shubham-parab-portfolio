import Image from "next/image";
import { siteConfig } from "@/config/site";

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[20.75rem] sm:max-w-[23rem] lg:ml-auto lg:mr-0 lg:max-w-[25.5rem]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 rounded-[2.8rem] bg-[radial-gradient(circle_at_50%_24%,rgba(249,115,22,0.28),transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-5 hidden rounded-[2.2rem] opacity-40 [background-image:linear-gradient(rgba(249,115,22,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(249,115,22,0.12)_1px,transparent_1px)] [background-size:26px_26px] lg:block"
      />

      <div className="relative rounded-[1.55rem] bg-[linear-gradient(180deg,rgba(249,115,22,0.95),rgba(249,115,22,0.18)_34%,rgba(255,255,255,0.08))] p-px shadow-[var(--shadow)]">
        <figure className="overflow-hidden rounded-[1.5rem] bg-surface">
          <div className="relative aspect-[4/5] bg-bg-secondary">
            <Image
              src={siteConfig.profileImage}
              alt="Portrait of Shubham Parab"
              fill
              preload
              fetchPriority="high"
              className="object-cover object-[center_12%]"
              sizes="(max-width: 640px) 84vw, 408px"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_26%,transparent_46%,rgba(9,9,11,0.34)_100%)]"
            />
          </div>
          <figcaption className="flex items-end justify-between gap-3 border-t border-border bg-surface px-4 py-3.5">
            <div>
              <p className="text-sm font-semibold tracking-tight text-text">
                {siteConfig.name}
              </p>
              <p className="mt-0.5 text-xs text-text-muted">Full Stack Engineer</p>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
              4.3+ years
            </p>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
