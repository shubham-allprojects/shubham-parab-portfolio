import Image from "next/image";
import { BrowserFrame } from "@/components/shared/browser-frame";
import type { ProjectPreview } from "@/data/projects";

type ProjectPreviewFrameProps = {
  preview: ProjectPreview;
  label: string;
  caption?: string;
};

export function ProjectPreviewFrame({
  preview,
  label,
  caption,
}: ProjectPreviewFrameProps) {
  return (
    <div className="relative bg-bg-secondary p-4 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(249,115,22,0.16),transparent_46%)]"
      />
      <div className="relative">
        <BrowserFrame label={label}>
          <Image
            src={preview.src}
            alt={preview.alt}
            width={preview.width}
            height={preview.height}
            className="h-auto w-full object-cover object-top"
            sizes="(max-width: 1024px) 100vw, 1100px"
          />
        </BrowserFrame>
        {caption ? (
          <p className="mt-3 text-xs leading-5 text-text-muted">{caption}</p>
        ) : null}
      </div>
    </div>
  );
}

export function NexflowPreview({ preview }: { preview: ProjectPreview }) {
  return (
    <ProjectPreviewFrame
      preview={preview}
      label="NEXFLOW demonstration"
      caption="Screenshot from the product demonstration. Demo workspace data is illustrative."
    />
  );
}
