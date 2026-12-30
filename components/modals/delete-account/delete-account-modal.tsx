"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { useDeleteAccountModal } from "./use-delete-account";
import { useState } from "react";
import { toast } from "sonner";
import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

function StepDots({ step, total }: { step: number; total: number }) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: total }, (_, index) => (
        <span
          key={index}
          className={cn(
            "h-1.5 rounded-full transition-all duration-300 ease-out",
            index === step ? "bg-primary" : "bg-primary/40",
          )}
          style={index === step ? { flex: 1 } : { width: 40 }}
        />
      ))}
    </div>
  );
}

export function DeleteAccountModal() {
  const { open, closeDialog } = useDeleteAccountModal();
  const [step, setStep] = useState(0);
  const [reason, setReason] = useState("");
  const [acknowledged, setAcknowledged] = useState(false);
  const [typed, setTyped] = useState("");
  const confirmText = "DELETE";

  function close() {
    closeDialog();
    setTimeout(() => {
      setStep(0);
      setReason("");
      setAcknowledged(false);
      setTyped("");
    }, 300);
  }

  const reasons = [
    "Too expensive",
    "Not using it enough",
    "Missing a feature I need",
    "Found an alternative",
    "Privacy concerns",
    "Other",
  ];

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) close();
      }}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Delete account</DialogTitle>
          <DialogDescription>
            This action is permanent and cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <StepDots step={step} total={3} />

        {step === 0 && (
          <div className="space-y-3 text-sm">
            <div className="font-medium">Why are you leaving?</div>
            <div className="grid grid-cols-1 gap-2">
              {reasons.map((item) => (
                <label
                  key={item}
                  onClick={() => setReason(item)}
                  className={cn(
                    "flex cursor-pointer items-center gap-2 rounded-md border p-2.5",
                    reason === item ? "border-primary" : "border-border",
                  )}
                  htmlFor={item}
                >
                  <Checkbox
                    name={item}
                    checked={reason === item}
                    onClick={() => setReason(item)}
                  />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-3 text-sm">
            <div className="space-y-1 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-destructive">
              <div className="flex items-center gap-2 text-sm font-medium">
                <AlertTriangle className="h-3.5 w-3.5" /> You will lose:
              </div>
              <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                <li>
                  All workspaces created by you if ownership is not transferred
                  to another user
                </li>
                <li>
                  Access to active subscriptions until the end of the current
                  billing period
                </li>
                <li>
                  Your email will be released for future sign-ups after 30 days
                </li>
              </ul>
            </div>
            <label htmlFor="acknowledged" className="flex items-start gap-2">
              <Checkbox
                checked={acknowledged}
                onClick={() => setAcknowledged((previous) => !previous)}
                className="mt-1"
                id="acknowledged"
              />
              <span>
                I understand my account and all data will be permanently
                deleted.
              </span>
            </label>
          </div>
        )}

        {step === 2 && (
          <label className="grid gap-2 text-sm">
            <span>
              Type{" "}
              <span className="font-mono font-semibold">{confirmText}</span> to
              confirm.
            </span>
            <input
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              placeholder={confirmText}
              className="h-10 w-full rounded-md border bg-secondary/40 px-3 font-mono text-sm"
            />
          </label>
        )}

        <DialogFooter>
          <Button variant="ghost" onClick={close}>
            Cancel
          </Button>
          <div className="flex flex-wrap gap-2">
            {step < 2 && (
              <Button
                variant="destructive"
                disabled={
                  (step === 0 && !reason) || (step === 1 && !acknowledged)
                }
                onClick={() => setStep(step + 1)}
              >
                Continue
              </Button>
            )}
            {step === 2 && (
              <Button
                variant="destructive"
                disabled={typed !== confirmText}
                onClick={() => {
                  toast.success("Account scheduled for deletion in 30 days");
                  close();
                }}
              >
                Permanently delete
              </Button>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
