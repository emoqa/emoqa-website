import AdminNav from "@/components/admin/AdminNav";
import { requireUser } from "@/lib/server/auth";

export const dynamic = "force-dynamic";

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return (
    <>
      <AdminNav user={{ name: user.name, username: user.username, isAdmin: user.role === "admin" }} />
      <div className="adm-page">{children}</div>
    </>
  );
}
