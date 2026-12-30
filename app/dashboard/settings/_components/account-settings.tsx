"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { KeyRound, Mail } from "lucide-react";
import { openChangeEmailModal } from "@/components/modals/change-email/use-change-email";
import { openChangePasswordModal } from "@/components/modals/change-password/use-change-password";
import { SettingRow } from "./components";
import { Separator } from "@/components/ui/separator";

export const AccountSettings: React.FC<{
  email: string;
}> = ({ email }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Account Settings</CardTitle>
        <CardDescription>Update your account information</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <SettingRow
          title="Email address"
          desc={`${email} — used for sign-in and notifications.`}
        >
          <Button onClick={openChangeEmailModal}>
            <Mail className="h-4 w-4" /> Change email
          </Button>
        </SettingRow>
        <Separator />
        <SettingRow
          title="Password"
          desc="Rotate your password regularly. Minimum 8 characters."
        >
          <Button onClick={openChangePasswordModal}>
            <KeyRound className="h-4 w-4" /> Change password
          </Button>
        </SettingRow>
      </CardContent>
    </Card>
  );
};
