"use client";

import {
  BriefcaseBusiness,
  FolderKanban,
  House,
  Layers,
  Mail,
  Network,
  UserRound,
} from "lucide-react";
import { SectionLink } from "@/components/shared/section-link";
import { navigationItems, type NavigationId } from "@/config/navigation";
import { cn } from "@/lib/utils";

const icons = {
  home: House,
  about: UserRound,
  skills: Layers,
  experience: BriefcaseBusiness,
  projects: FolderKanban,
  architecture: Network,
  contact: Mail,
} as const;

type NavLinksProps = {
  activeId: NavigationId;
  onNavigate?: () => void;
};

export function NavLinks({ activeId, onNavigate }: NavLinksProps) {
  return (
    <ul className="space-y-0.5">
      {navigationItems.map((item) => {
        const Icon = icons[item.id];
        const active = activeId === item.id;
        return (
          <li key={item.id}>
            <SectionLink
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "true" : undefined}
              className={cn(
                "relative flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm transition-colors",
                active
                  ? "bg-accent/12 font-medium text-accent"
                  : "text-text-secondary hover:bg-surface/80 hover:text-text",
              )}
            >
              {active ? (
                <span
                  className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-accent"
                  aria-hidden="true"
                />
              ) : null}
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              {item.label}
            </SectionLink>
          </li>
        );
      })}
    </ul>
  );
}
