"use client";

import { deleteAccountAction } from "@/actions/account/account";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import useServerAction from "@/hooks/use-server-action";
import { AlertTriangle } from "lucide-react";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { useDeleteAccountModal } from "./use-delete-account";

export function DeleteAccountModal() {
  const { open, closeDialog } = useDeleteAccountModal();
  const [acknowledged, setAcknowledged] = useState(false);
  const [typed, setTyped] = useState("");
  const { call: deleteAccount, loading } = useServerAction(deleteAccountAction);
  const router = useRouter();

  function close() {
    closeDialog();
    setAcknowledged(false);
    setTyped("");
  }

  async function confirmDeletion() {
    if (!acknowledged || typed !== "DELETE") return;

    try {
      const result = await deleteAccount();
      if (!result?.deleted) return;
      close();
      await signOut({ redirect: false });
      router.replace("/");
    } catch {
      toast.error("We could not delete your account. Try again later.");
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen && !loading) close();
      }}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Delete account</DialogTitle>
          <DialogDescription>
            This permanently deletes your account immediately. This cannot be
            undone.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 text-sm">
          <div className="flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-destructive">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              Your sign-in account and connected authentication data will be
              deleted. Any product-specific data must have its own deletion
              policy.
            </p>
          </div>

          <label className="flex items-start gap-2">
            <Checkbox
              checked={acknowledged}
              onCheckedChange={(checked) => setAcknowledged(checked === true)}
              className="mt-0.5"
              id="acknowledge-account-deletion"
            />
            <span>I understand that this deletion is permanent.</span>
          </label>

          <label className="grid gap-2">
            <span>
              Type <span className="font-mono font-semibold">DELETE</span> to
              confirm.
            </span>
            <Input
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              autoComplete="off"
              className="font-mono"
            />
          </label>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={close} disabled={loading}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={confirmDeletion}
            disabled={loading || !acknowledged || typed !== "DELETE"}
          >
            {loading ? "Deleting..." : "Permanently delete account"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
