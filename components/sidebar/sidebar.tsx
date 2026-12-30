"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";
import { LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "../logo";
import type { ReactNode } from "react";

export function AppSidebar() {
  const path = usePathname();
  const { open } = useSidebar();

  const navItems: {
    title: string;
    url: string;
    icon: ReactNode;
    items?: { title: string; url: string; icon: ReactNode }[];
  }[] = [
    {
      title: "Overview",
      url: `/dashboard/`,
      icon: <LayoutDashboard />,
    },
  ];
  return (
    <Sidebar id="onborda-sidebar" collapsible="icon">
      <SidebarHeader>
        <Logo iconOnly={!open} size="sm" />
      </SidebarHeader>
      <SidebarContent>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.title}>
                <Link href={item.url} className="font-medium">
                  <SidebarMenuButton isActive={path === item.url}>
                    {item.icon}
                    {item.title}
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

      </SidebarContent>
    </Sidebar>
  );
}
