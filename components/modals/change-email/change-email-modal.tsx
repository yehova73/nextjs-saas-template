"use client";

import { sendChangeEmailRequestAction } from "@/actions/account/email-change";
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
import { useChangeEmailModal } from "./use-change-email";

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

export function ChangeEmailModal({ hasPassword }: { hasPassword: boolean }) {
  const { open, closeDialog } = useChangeEmailModal();
  const [email, setEmail] = useState("");
  const [confirmEmail, setConfirmEmail] = useState("");
  const [password, setPassword] = useState("");
  const { call: sendEmailChange, loading } = useServerAction(
    sendChangeEmailRequestAction,
  );

  function reset() {
    setEmail("");
    setConfirmEmail("");
    setPassword("");
  }

  function close() {
    reset();
    closeDialog();
  }

  async function submit() {
    if (!email || !confirmEmail) {
      toast.error("Fill in all fields");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Enter a valid email");
      return;
    }
    if (email !== confirmEmail) {
      toast.error("Email addresses do not match");
      return;
    }
    if (hasPassword && !password) {
      toast.error("Confirm your password");
      return;
    }

    const data = await sendEmailChange(email, password || undefined);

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
          <DialogTitle>Change email address</DialogTitle>
          <DialogDescription>
            We&apos;ll send a confirmation link to the new address.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <TextField
            label="New email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={setEmail}
            placeholder="you@company.com"
          />
          <TextField
            label="Confirm new email"
            type="email"
            autoComplete="email"
            value={confirmEmail}
            onChange={setConfirmEmail}
            placeholder="you@company.com"
          />
          {hasPassword && (
            <TextField
              label="Confirm password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={setPassword}
              placeholder="Your current password"
            />
          )}
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={close} disabled={loading}>
            Cancel
          </Button>
          <Button onClick={submit} disabled={loading}>
            {loading ? "Sending..." : "Send verification"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
