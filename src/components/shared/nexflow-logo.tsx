import Image from "next/image";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type NexflowLogoProps = {
  className?: string;
  preload?: boolean;
};

export function NexflowLogo({ className, preload = false }: NexflowLogoProps) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      <Image
        src={siteConfig.nexflowLogoLight}
        alt="NEXFLOW"
        width={1024}
        height={341}
        preload={preload}
        className="h-9 w-auto object-contain dark:hidden"
      />
      <Image
        src={siteConfig.nexflowLogoDark}
        alt="NEXFLOW"
        width={788}
        height={138}
        preload={preload}
        className="hidden h-8 w-auto object-contain dark:block"
      />
    </span>
  );
}
