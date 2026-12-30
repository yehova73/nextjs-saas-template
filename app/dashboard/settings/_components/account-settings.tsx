"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { KeyRound, Mail, UserRound } from "lucide-react";
import { openChangeEmailModal } from "@/components/modals/change-email/use-change-email";
import { openChangePasswordModal } from "@/components/modals/change-password/use-change-password";
import { SettingRow } from "./components";
import { Separator } from "@/components/ui/separator";
import { updateUserNameAction } from "@/actions/account/account";
import useServerAction from "@/hooks/use-server-action";
import { useState, type FormEvent } from "react";

export const AccountSettings: React.FC<{
  email: string;
  name: string;
}> = ({ email, name: initialName }) => {
  const [name, setName] = useState(initialName);
  const { call: updateName, loading } = useServerAction(updateUserNameAction);

  async function submitName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const updated = await updateName({ name });
    if (updated?.name) setName(updated.name);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Account Settings</CardTitle>
        <CardDescription>Update your account information</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <SettingRow
          title="Name"
          desc="This name is shown on your account."
        >
          <form onSubmit={submitName} className="flex items-center gap-2">
            <Input
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={100}
              required
              aria-label="Account name"
              className="w-40"
            />
            <Button
              type="submit"
              disabled={loading || !name.trim() || name.trim() === initialName}
            >
              <UserRound className="h-4 w-4" />
              {loading ? "Saving..." : "Save"}
            </Button>
          </form>
        </SettingRow>
        <Separator />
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
