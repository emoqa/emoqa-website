import type { Metadata } from "next";
import Link from "next/link";
import BlogCard from "@/components/blog/BlogCard";
import CTA from "@/components/sections/CTA";
import { PageHead } from "@/components/site/ui";
import { pageMeta } from "@/lib/meta";
import { listPublicCategories, listPublished } from "@/lib/server/posts";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMeta(
  "Blog: Kiosks, AI, Signage, IoT & Software | EMOQA",
  "Ideas on digital signage, healthcare kiosks, AI, IoT and software from the EMOQA team.",
  "/blogs/",
);

type Props = { searchParams: Promise<{ category?: string | string[] }> };

export default async function BlogsPage({ searchParams }: Props) {
  const { category } = await searchParams;
  const categories = listPublicCategories();
  const active = categories.find((c) => c === category);
  const blogs = listPublished(active);

  return (
    <>
      <PageHead title="Ideas from the people who build.">
        <p>Notes on hardware, software and AI from the EMOQA team.</p>
      </PageHead>

      <section className="r-pad" style={{ padding: "80px 24px 100px", background: "var(--mist)" }}>
        <div style={{ maxWidth: "1248px", margin: "0 auto" }}>
          {categories.length > 1 && (
            <nav aria-label="Blog categories" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px", marginBottom: "48px" }}>
              {[undefined, ...categories].map((c) => (
                <Link
                  key={c ?? "all"}
                  href={c ? `/blogs?category=${encodeURIComponent(c)}` : "/blogs"}
                  scroll={false}
                  aria-current={c === active ? "page" : undefined}
                  className="blog-chip"
                >
                  {c ?? "All"}
                </Link>
              ))}
            </nav>
          )}
          <h2 className="sr-only">Articles</h2>
          {blogs.length === 0 && <p style={{ textAlign: "center", color: "var(--muted)" }}>New articles are coming soon.</p>}
          <div className="r-3col" style={{ gap: "24px" }}>
            {blogs.map((b) => <BlogCard key={b.slug} blog={b} />)}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
