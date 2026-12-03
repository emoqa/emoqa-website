import EditorLoader from "@/components/admin/EditorLoader";
import { requireUser } from "@/lib/server/auth";
import { listAllCategories } from "@/lib/server/posts";

export default async function NewPostPage() {
  const user = await requireUser();
  return <EditorLoader key="new" post={null} categories={await listAllCategories()} defaultAuthor={user.name} />;
}
