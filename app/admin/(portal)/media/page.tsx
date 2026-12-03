import MediaLibrary from "@/components/admin/MediaLibrary";
import { requireUser } from "@/lib/server/auth";

export default async function MediaPage() {
  const user = await requireUser();
  return (
    <>
      <h1 className="adm-h1">Media library</h1>
      <MediaLibrary canDelete={user.role === "admin"} />
    </>
  );
}
