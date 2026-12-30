"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Building2,
  ClipboardCheck,
  LogOut,
  MessageCircleQuestionMark,
  Moon,
  Plus,
  Settings,
  Sun,
  UserPlus,
} from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { toast } from "sonner";

declare global {
  interface Window {
    snappa?: {
      show: (
        mode?: "simple" | "screenshot" | "video" | "speak" | "select-element",
      ) => void;
    };
  }
}

export const UserDropdown: React.FC<{
  user: { name: string; email: string; image?: string };
}> = ({ user }) => {
  const router = useRouter();
  const { setTheme, theme } = useTheme();
  const { update } = useSession();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="cursor-pointer">
        <Avatar>
          <AvatarImage src={user.image} alt={user.name} />
          <AvatarFallback>{user.name.substring(0, 2)}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="max-h-none w-56" align="end">
        <div className="flex items-center gap-2 p-2">
          <Avatar>
            <AvatarImage src={user.image} alt={user.name} />
            <AvatarFallback>{user.name.substring(0, 2)}</AvatarFallback>
          </Avatar>
          <div>
            <div className="text-sm">{user.name || "Your Profile"}</div>
            <div className="text-[10px] text-muted-foreground truncate max-w-40">
              {user.email}
            </div>
          </div>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "light" ? <Moon /> : <Sun />} Switch to{" "}
            {theme === "light" ? "Dark" : "Light"} Mode
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => {
              if (!window.snappa) {
                toast.error("Support widget is not ready yet");
                return;
              }
              (window.snappa as any).open("screenshot");
            }}
          >
            <MessageCircleQuestionMark /> Support
          </DropdownMenuItem>

          <DropdownMenuItem onClick={() => router.push(`/dashboard/settings`)}>
            <Settings />
            Account Settings
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem
            variant="destructive"
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            <LogOut /> Sign Out
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
