import PostsTable from "@/components/admin/PostsTable";
import { formatDate, stateOf } from "@/lib/blog-types";
import { requireUser } from "@/lib/server/auth";
import { countByState, listAll } from "@/lib/server/posts";

export default async function DashboardPage() {
  const user = await requireUser();
  const posts = await listAll();
  return (
    <PostsTable
      canDelete={user.role === "admin"}
      counts={countByState(posts)}
      rows={posts.map((p) => ({
        id: p.id, title: p.title, slug: p.slug, category: p.category, author: p.author, state: stateOf(p),
        date: formatDate(p.status === "published" ? p.publishAt : p.updatedAt, true),
      }))}
    />
  );
}
