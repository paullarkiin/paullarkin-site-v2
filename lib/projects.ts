import type { IconName } from "@/lib/icons";

export type ProjectItem = {
  title: string;
  description: string;
  icon: IconName;
  iconLabel?: string;
  href: string;
  comingSoon?: boolean;
};

export const projects: ProjectItem[] = [
  {
    title: "UI Kitchen",
    description: "UI Experiments built in code",
    icon: "layers",
    href: "https://uikitchen.paullarkin.info/",
  },
  {
    title: "Lakrits UI",
    description: "React Component Library",
    icon: "planet",
    href: "https://lakrits.paullarkin.info/",
  },
  {
    title: "ElevateNI",
    description: "Co-founded a student-led conference",
    icon: "elevate",
    href: "https://www.instagram.com/ElevateNI",
  },
];
