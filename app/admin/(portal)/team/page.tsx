import TeamManager from "@/components/admin/TeamManager";
import { listTeam, requireAdmin } from "@/lib/server/auth";

export default async function TeamPage() {
  const me = await requireAdmin();
  return (
    <>
      <h1 className="adm-h1">Team</h1>
      <TeamManager me={me.id} initial={await listTeam()} />
    </>
  );
}
