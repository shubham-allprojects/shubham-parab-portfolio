import Image from "next/image";
import { projects } from "@/data/projects";

export function NexflowPreview() {
  const preview = projects.find((project) => project.slug === "nexflow")?.preview;

  if (!preview) {
    return null;
  }

  return (
    <div className="flex h-full min-h-[18rem] flex-col bg-[#0c0c10] p-4 sm:p-5">
      <div className="overflow-hidden rounded-lg border border-white/10 bg-black">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
          <span className="size-2 rounded-full bg-zinc-500" />
          <span className="size-2 rounded-full bg-zinc-500" />
          <span className="size-2 rounded-full bg-zinc-500" />
          <span className="ml-2 truncate font-mono text-[11px] text-zinc-400">
            NEXFLOW demonstration
          </span>
        </div>
        <Image
          src={preview.src}
          alt={preview.alt}
          width={preview.width}
          height={preview.height}
          className="h-auto w-full object-cover object-top"
          sizes="(max-width: 1024px) 100vw, 560px"
        />
      </div>
      <p className="mt-3 text-xs leading-5 text-zinc-400">
        Screenshot from the product demonstration. Demo workspace data is illustrative.
      </p>
    </div>
  );
}
