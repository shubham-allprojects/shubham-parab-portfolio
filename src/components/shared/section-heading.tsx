type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="section-kicker">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-text sm:text-[2.15rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-7 text-text-secondary">{description}</p>
      ) : null}
    </div>
  );
}
