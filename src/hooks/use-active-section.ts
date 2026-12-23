"use client";

import { useNavigation } from "@/components/providers/navigation-provider";

export function useActiveSection() {
  return useNavigation().activeId;
}
