import { skillMarks } from "@/data/skills";

export function TechMark({ name }: { name: string }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 font-mono text-[10px] font-semibold tracking-wide text-accent"
    >
      {skillMarks[name] ?? name.slice(0, 2)}
    </span>
  );
}
