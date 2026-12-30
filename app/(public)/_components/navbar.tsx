"use client";

import { Logo } from "@/components/logo";
import { useAuthModal } from "@/components/modals/auth-modal/use-auth-modal";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowRight } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Navbar() {
  const { data: session, status } = useSession();
  const [scrolled, setScrolled] = useState(false);
  const { openDialog } = useAuthModal();
  const name = session?.user?.name?.trim() || "";
  const initials =
    name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "U";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? "border-border" : "border-transparent"
      }`}
      style={{
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        background: "rgba(250,246,239,0.82)",
      }}
    >
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6 md:px-0">
        <Logo />

        <div className="flex items-center justify-end gap-3">
          {status !== "loading" && !session?.user && (
            <>
              <button
                onClick={() => openDialog("signin")}
                className="hidden cursor-pointer font-body text-[14px] text-ink/80 transition-colors hover:text-ink sm:inline"
              >
                Sign in
              </button>
              <button
                onClick={() => openDialog("signup")}
                className="cursor-pointer rounded-full bg-secondary px-5 py-2.5 font-body text-[14px] font-medium text-cream transition-colors hover:bg-primary-hover"
              >
                Get started
              </button>
            </>
          )}
          {status !== "loading" && session?.user && (
            <Link
              href="/dashboard"
              className="flex items-center rounded-full bg-secondary px-5 py-2.5 font-body text-[14px] font-medium text-cream transition-colors hover:bg-primary-hover"
            >
              <Avatar size="sm" className="mr-2">
                <AvatarImage
                  src={session.user.image || ""}
                  alt={session.user.name || "User avatar"}
                />
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
              <span className="mb-0.5">Dashboard</span>
              <ArrowRight className="ml-1 size-4" />
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}

export function MobileStickyCta() {
  const { openDialog } = useAuthModal();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border glass-panel px-4 py-3 md:hidden">
      <button
        type="button"
        onClick={() => openDialog("signup")}
        className="flex w-full items-center justify-center rounded-xl bg-ink px-4 py-3 text-sm font-semibold text-ink-foreground"
      >
        Get started
      </button>
    </div>
  );
}
