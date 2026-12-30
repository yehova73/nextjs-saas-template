"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Trash2 } from "lucide-react";
import { SettingRow } from "./components";
import { openDeleteAccountModal } from "@/components/modals/delete-account/use-delete-account";

export const AccountSettingsDangerZone: React.FC = () => {
  return (
    <Card className="border !border-destructive/30">
      <CardHeader>
        <CardTitle className="text-destructive">Danger Zone</CardTitle>
        <CardDescription>Irreversible and destructive actions</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <SettingRow
          title="Delete account"
          desc="Permanently delete your account and all associated data."
        >
          <Button onClick={openDeleteAccountModal} variant={"destructive"}>
            <Trash2 className="h-4 w-4" /> Delete account
          </Button>
        </SettingRow>
      </CardContent>
    </Card>
  );
};
