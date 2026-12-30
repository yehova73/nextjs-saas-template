"use client";

import {
  confirmChangeEmailRequestAction,
  verifyChangeEmailRequestAction,
} from "@/actions/account/email-change";
import { Logo } from "@/components/logo";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AlertCircle, Check, Loader2 } from "lucide-react";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ChangeEmailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [targetEmail, setTargetEmail] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notificationFailed, setNotificationFailed] = useState(false);
  const [success, setSuccess] = useState(false);
  const [isTokenChecking, setIsTokenChecking] = useState(true);
  const [isConfirming, setIsConfirming] = useState(false);

  useEffect(() => {
    let active = true;

    async function validateToken() {
      if (!token) {
        setError("This email change link is missing or invalid.");
        setIsTokenChecking(false);
        return;
      }

      try {
        const result = await verifyChangeEmailRequestAction(token);
        if (!active) return;
        if (result) {
          setTargetEmail(result.newEmail);
        } else {
          setError("This email change link is invalid, expired, or already used.");
        }
      } catch {
        if (active) {
          setError("We could not validate this link. Please try again later.");
        }
      } finally {
        if (active) setIsTokenChecking(false);
      }
    }

    void validateToken();
    return () => {
      active = false;
    };
  }, [token]);

  async function confirmEmailChange() {
    if (!token) return;
    setIsConfirming(true);
    setError(null);
    try {
      const result = await confirmChangeEmailRequestAction(token);
      if (!result) {
        setError("This email change link is invalid, expired, or already used.");
        setTargetEmail(null);
        return;
      }

      setTargetEmail(result.email);
      setNotificationFailed(!result.notificationSent);
      setSuccess(true);
      await signOut({ redirect: false });
    } catch {
      setError(
        "We could not complete this email change. The address may no longer be available.",
      );
    } finally {
      setIsConfirming(false);
    }
  }

  return (
    <div className="min-h-screen bg-background/80 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center py-4">
          <Link href="/">
            <Logo />
          </Link>
        </div>

        <Card className="shadow shadow-primary border-0">
          <CardHeader>
            <CardTitle className="text-2xl text-center">
              {success
                ? "Email address updated"
                : "Confirm email change"}
            </CardTitle>
            <CardDescription className="text-center">
              {isTokenChecking
                ? "Checking your confirmation link..."
                : success
                  ? "Your sign-in email has been changed."
                  : targetEmail
                    ? "Confirm that you want to use this address to sign in."
                    : "This confirmation link cannot be used."}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {isTokenChecking ? (
              <div className="flex justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : success ? (
              <div className="space-y-4 py-4 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <Check className="h-8 w-8" />
                </div>
                <p className="text-muted-foreground">
                  The sign-in email for your account is now {targetEmail}.
                </p>
                {notificationFailed && (
                  <p className="text-sm text-destructive">
                    The change succeeded, but we could not send a confirmation
                    email.
                  </p>
                )}
                <Button
                  className="w-full"
                  onClick={() => router.push("/?action=login")}
                >
                  Continue to sign in
                </Button>
              </div>
            ) : (
              <>
                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}
                {targetEmail && (
                  <>
                    <p className="text-center font-medium">{targetEmail}</p>
                    <p className="text-center text-sm text-muted-foreground">
                      This change takes effect only after you confirm it.
                    </p>
                    <Button
                      className="w-full"
                      onClick={confirmEmailChange}
                      disabled={isConfirming}
                    >
                      {isConfirming ? "Updating..." : "Confirm email change"}
                    </Button>
                  </>
                )}
                {!targetEmail && (
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => router.push("/?action=login")}
                  >
                    Back to sign in
                  </Button>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
