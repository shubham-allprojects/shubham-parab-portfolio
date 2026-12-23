import Image from "next/image";

const modules = ["Identity", "Projects", "Tasks", "Calendar", "Teams", "Support"];

export function NexflowPreview() {
  return (
    <div className="flex h-full min-h-72 flex-col justify-between bg-[#07070a] p-6 text-white">
      <Image
        src="/assets/images/projects/nexflow/nexflow-logo.webp"
        alt="NEXFLOW product logo"
        width={320}
        height={120}
        className="h-16 w-auto object-contain object-left"
      />
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-orange-400">
          Implemented workspace modules
        </p>
        <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-zinc-300">
          {modules.map((module) => (
            <li key={module} className="rounded-xl border border-white/10 px-3 py-2">
              {module}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
