"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";
import { ChevronRight, LayoutDashboard, Settings } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible";
import { Logo } from "../logo";

export const AppSidebar: React.FC<{}> = ({}) => {
  const path = usePathname();
  const { open } = useSidebar();
  const { data: session } = useSession();

  const navItems: {
    title: string;
    url: string;
    icon: React.ReactNode;
    items?: { title: string; url: string; icon: React.ReactNode }[];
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

        {open && (
          <SidebarFooter className="mt-auto pb-2">
            {/* {subscription.isTrial && (
              <>
                <Card className="w-full bg-blue-200 border-blue-300/50">
                  <CardHeader>
                    <CardTitle className="text-sm">Free Plan</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button
                      onClick={() => router.push(`/app/billing`)}
                      className="mt-2 w-full"
                    >
                      Upgrade Now
                    </Button>
                  </CardContent>
                </Card>
                <Separator />
              </>
            )} */}
          </SidebarFooter>
        )}
      </SidebarContent>
    </Sidebar>
  );
};
