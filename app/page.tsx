"use client";

import { useAuthModal } from "@/components/modals/auth-modal/use-auth-modal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const { openDialog } = useAuthModal();

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <Card className="w-full max-w-sm">
        <CardContent className="flex justify-center">
          <Button onClick={() => openDialog("signin")}>Sign in</Button>
        </CardContent>
      </Card>
    </main>
  );
}
