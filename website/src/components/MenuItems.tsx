import {
  BookMarked,
  Github,
  LogIn,
  LucideIcon,
  Activity,
  Network,
} from "lucide-react";

export interface SidebarItems {
  routes: Array<{
    label: string;
    href: string;
    icon?: LucideIcon;
  }>;
}

export const sidebarItems: SidebarItems = {
  routes: [
    {
      label: "Mapping Registry",
      href: "https://mapper.carrot.ac.uk/registry",
      icon: Network,
    },
    {
      label: "Documentation",
      href: "/documentation",
      icon: BookMarked,
    },
    {
      label: "GitHub",
      href: "https://github.com/Health-Informatics-UoN/Carrot",
      icon: Github,
    },
    {
      label: "Status",
      href: "https://status.carrot.ac.uk",
      icon: Activity,
    },
    {
      label: "Login",
      href: "https://mapper.carrot.ac.uk",
      icon: LogIn,
    },
  ],
};
