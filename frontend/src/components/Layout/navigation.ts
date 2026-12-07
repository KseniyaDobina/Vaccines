import type { IconName } from "../ui/Icon";

export type NavigationItem = { label: string; icon: IconName };
export const navItems: NavigationItem[] = [
  { label: "Обзор", icon: "grid" },
  { label: "Мои прививки", icon: "syringe" },
  { label: "План прививок", icon: "calendar" },
  { label: "Профиль", icon: "user" },
  { label: "О проекте", icon: "info" },
];
export type SectionName = NavigationItem["label"];
