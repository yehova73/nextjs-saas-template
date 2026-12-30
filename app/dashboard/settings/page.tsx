import { getUserFromSession } from "@/actions/account/account";
import { prisma } from "@/lib/prisma";
import { DashboardPageHeader } from "@/components/dashboard-page-header";
import { AccountSettings } from "./_components/account-settings";
import { AccountSettingsDangerZone } from "./_components/account-settings-danger-zone";
import { ChangeEmailModal } from "@/components/modals/change-email/change-email-modal";
import { ChangePasswordModal } from "@/components/modals/change-password/change-password-modal";
import { DeleteAccountModal } from "@/components/modals/delete-account/delete-account-modal";

export default async function SettingsPage() {
  const user = await getUserFromSession();

  const details = await prisma.user.findUnique({
    where: { id: user.id },
    select: {
      email: true,
      password: true,
      name: true,
    },
  });

  return (
    <>
      <div className="max-w-7xl mx-auto w-full space-y-6">
        <DashboardPageHeader
          title="Account Settings"
          description="Manage your account and preferences"
        />
        <AccountSettings
          email={details?.email || ""}
          name={details?.name || ""}
        />
        <AccountSettingsDangerZone />
      </div>
      <ChangePasswordModal hasPassword={!!details?.password} />
      <ChangeEmailModal hasPassword={!!details?.password} />
      <DeleteAccountModal />
    </>
  );
}

export const instant = false;
