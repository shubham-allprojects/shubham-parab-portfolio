import Image from "next/image";
import { BrowserFrame } from "@/components/shared/browser-frame";
import { projects } from "@/data/projects";

export function NexflowPreview() {
  const preview = projects.find((project) => project.slug === "nexflow")?.preview;

  if (!preview) {
    return null;
  }

  return (
    <div className="bg-[#0c0c10] p-4 sm:p-6">
      <BrowserFrame label="NEXFLOW demonstration">
        <Image
          src={preview.src}
          alt={preview.alt}
          width={preview.width}
          height={preview.height}
          className="h-auto w-full object-cover object-top"
          sizes="(max-width: 1024px) 100vw, 1100px"
        />
      </BrowserFrame>
      <p className="mt-3 text-xs leading-5 text-zinc-400">
        Screenshot from the product demonstration. Demo workspace data is illustrative.
      </p>
    </div>
  );
}
