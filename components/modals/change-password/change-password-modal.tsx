"use client";

import { updatePasswordAction } from "@/actions/account/password";
import useServerAction from "@/hooks/use-server-action";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useState, type ChangeEvent } from "react";
import { toast } from "sonner";
import { useChangePasswordModal } from "./use-change-password";

type TextFieldProps = Omit<React.ComponentProps<"input">, "onChange"> & {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

function TextField({ label, value, onChange, ...props }: TextFieldProps) {
  return (
    <label className="grid gap-2 text-sm">
      <span className="font-medium text-foreground/90">{label}</span>
      <Input
        value={value}
        onChange={(event: ChangeEvent<HTMLInputElement>) =>
          onChange(event.target.value)
        }
        {...props}
      />
    </label>
  );
}

export function ChangePasswordModal({ hasPassword }: { hasPassword: boolean }) {
  const { open, closeDialog } = useChangePasswordModal();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const { call: updatePassword, loading } =
    useServerAction(updatePasswordAction);

  function reset() {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  }

  function close() {
    reset();
    closeDialog();
  }

  async function submit() {
    if (hasPassword && !currentPassword) {
      toast.error("Fill in all fields");
      return;
    }
    if (!newPassword) {
      toast.error("Fill in all fields");
      return;
    }
    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords don't match");
      return;
    }

    const data = await updatePassword({
      oldPassword: currentPassword,
      newPassword,
    });

    if (data !== null) close();
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) close();
      }}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {hasPassword ? "Change password" : "Set password"}
          </DialogTitle>
          <DialogDescription>
            {hasPassword
              ? "Enter your current password, then choose a new one."
              : "Create a password so you can sign in with email and password."}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          {hasPassword && (
            <TextField
              label="Current password"
              type="password"
              autoComplete="current-password"
              value={currentPassword}
              onChange={setCurrentPassword}
              placeholder="Enter your current password"
            />
          )}
          <TextField
            label={hasPassword ? "New password" : "Password"}
            type="password"
            autoComplete="new-password"
            value={newPassword}
            onChange={setNewPassword}
            placeholder="At least 8 characters"
          />
          <TextField
            label={hasPassword ? "Confirm new password" : "Confirm password"}
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={setConfirmPassword}
            placeholder="Repeat password"
          />
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={close} disabled={loading}>
            Cancel
          </Button>
          <Button onClick={submit} disabled={loading}>
            {loading ? "Updating..." : "Update password"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
