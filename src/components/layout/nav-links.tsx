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
import Link from "next/link";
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
    <ul className="space-y-1">
      {navigationItems.map((item) => {
        const Icon = icons[item.id];
        const active = activeId === item.id;
        return (
          <li key={item.id}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "true" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                active
                  ? "bg-accent/12 text-accent"
                  : "text-text-secondary hover:bg-surface hover:text-text",
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
