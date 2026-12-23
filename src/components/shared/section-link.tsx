"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { parseSectionHref } from "@/config/navigation";
import { useNavigation } from "@/components/providers/navigation-provider";

type SectionLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  "data-magnetic"?: string;
};

export function SectionLink({
  href,
  onClick,
  children,
  ...props
}: SectionLinkProps) {
  const { navigateToSection } = useNavigation();
  const sectionId = parseSectionHref(href);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      !sectionId ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    if (window.location.pathname !== "/") {
      return;
    }

    event.preventDefault();
    navigateToSection(sectionId, { history: "push" });
  }

  return (
    <Link href={href} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
