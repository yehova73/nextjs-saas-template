import { getPotentialUserFromSession } from "@/actions/account/account";

import { AppSidebar } from "@/components/sidebar/sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { UserDropdown } from "@/components/user-dropdown";
import { prisma } from "@/lib/prisma";
import { ThemeProvider } from "next-themes";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type React from "react";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getPotentialUserFromSession();
  if (!user) {
    return redirect("/?action=login");
  }

  const cookiesState = await cookies();
  const sidebarCookie = cookiesState.get("sidebar_state");

  return (
    <ThemeProvider attribute={"class"} defaultTheme="dark">
      <div className="[--header-height:calc(--spacing(14))]" id="dashboard">
        <SidebarProvider
          className="flex flex-col"
          defaultOpen={sidebarCookie?.value !== "false"}
        >
          <div className="flex flex-1 min-w-0">
            <AppSidebar />
            <SidebarInset className="min-w-0 flex-1">
              <header className="sticky top-0 flex h-12 shrink-0 items-center gap-2 border-b bg-background z-50 px-4">
                <SidebarTrigger className="-ml-1" />

                <div className="ml-auto flex gap-2 items-center">
                  <UserDropdown
                    user={{
                      name: user.name || "",
                      image: user.image || "",
                      email: user.email || "",
                    }}
                  />
                </div>
              </header>
              <main className="p-2 md:p-6 min-h-[calc(100vh-var(--header-height)-2px)] min-w-0 ">
                <div className="flex-1 flex flex-col h-full w-full mx-auto min-w-0">
                  {children}
                </div>
              </main>
            </SidebarInset>
          </div>
        </SidebarProvider>
      </div>
    </ThemeProvider>
  );
}

export const instant = false;
