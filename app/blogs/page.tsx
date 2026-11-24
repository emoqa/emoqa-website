import type { Metadata } from "next";
import Link from "next/link";
import BlogCard from "@/components/blog/BlogCard";
import CTA from "@/components/sections/CTA";
import { listPublicCategories, listPublished } from "@/lib/server/posts";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blogs — Emoqa",
  description: "Ideas on digital signage, healthcare kiosks, AI agents, IoT and software from the Emoqa team.",
};

type Props = { searchParams: Promise<{ category?: string | string[] }> };

export default async function BlogsPage({ searchParams }: Props) {
  const { category } = await searchParams;
  const categories = listPublicCategories();
  const active = categories.find((c) => c === category);
  const blogs = listPublished(active);

  return (
    <>
      <section style={{ padding: "140px 24px 80px", background: "#fff" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          <p className="anim-badge" style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#4B00A0", marginBottom: "20px" }}>
            Our Blogs
          </p>
          <h1 className="anim-h1" style={{ fontSize: "clamp(40px,6vw,72px)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1.06, color: "#1D1D1F", marginBottom: "28px" }}>
            Ideas from the<br /><span className="gradient-text">people who build.</span>
          </h1>
          <p className="anim-subtext" style={{ fontSize: "20px", color: "#6E6E73", lineHeight: 1.7, maxWidth: "600px", margin: "0 auto" }}>
            Notes on hardware, software and AI from the Emoqa team.
          </p>
        </div>
      </section>

      <section className="r-pad" style={{ padding: "80px 24px 100px", background: "#F5F5F7" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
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
          {blogs.length === 0 && <p style={{ textAlign: "center", color: "#6E6E73" }}>New articles are coming soon.</p>}
          <div className="r-3col" style={{ gap: "24px" }}>
            {blogs.map((b) => <BlogCard key={b.slug} blog={b} />)}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
