import { RevealOnScroll } from "@/components/shared/scroll-reveal-root";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  index?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  index,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      data-reveal=""
      className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-3xl"}
    >
      <RevealOnScroll />
      <div className="flex items-center gap-3">
        {index ? (
          <span className="font-mono text-xs tracking-[0.18em] text-text-muted">
            {index}
          </span>
        ) : null}
        <p className="section-kicker">{eyebrow}</p>
      </div>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-text sm:text-[2.45rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-2xl text-base leading-7 text-text-secondary">
          {description}
        </p>
      ) : null}
    </div>
  );
}
