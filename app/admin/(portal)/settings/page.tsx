import PasswordForm from "@/components/admin/PasswordForm";
import { requireUser } from "@/lib/server/auth";

export default async function SettingsPage() {
  await requireUser();
  return (
    <>
      <h1 className="adm-h1">Settings</h1>
      <PasswordForm />
    </>
  );
}
