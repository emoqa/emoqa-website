import { readTime, type Post } from "@/lib/blog-types";
import { BlogCover } from "./BlogCard";

type Props = {
  post: Pick<Post, "title" | "excerpt" | "content" | "cover" | "coverAlt" | "category" | "tags" | "author" | "accent" | "icon" | "titleFont" | "bodyFont">;
  date: string;
};

/** Used by the public page and by the editor preview, so both always look the same. */
export default function BlogArticle({ post, date }: Props) {
  const meta = [post.author, date, readTime(post.content)].filter(Boolean).join(" · ");
  return (
    <>
      {post.category && (
        <p style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: post.accent, margin: "36px 0 16px" }}>
          {post.category}
        </p>
      )}
      <h1 style={{ fontFamily: post.titleFont || undefined, fontSize: "clamp(34px,5vw,56px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.1, color: "#1D1D1F", margin: "16px 0 20px", overflowWrap: "anywhere" }}>
        {post.title}
      </h1>
      <p style={{ fontSize: "14px", color: "#6E6E73", marginBottom: "36px" }}>{meta}</p>
      <div style={{ borderRadius: "24px", overflow: "hidden", marginBottom: "40px" }}>
        <BlogCover blog={post} height={360} />
      </div>
      {post.excerpt && (
        <p style={{ fontFamily: post.bodyFont || undefined, fontSize: "20px", color: "#1D1D1F", lineHeight: 1.7, marginBottom: "28px" }}>{post.excerpt}</p>
      )}
      {/* Sanitised on the server before it is stored. See lib/server/sanitize.ts */}
      <div className="blog-content" style={{ fontFamily: post.bodyFont || undefined }} dangerouslySetInnerHTML={{ __html: post.content }} />
      {post.tags.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "48px" }}>
          {post.tags.map((t) => (
            <span key={t} style={{ padding: "5px 14px", borderRadius: "999px", fontSize: "13px", fontWeight: 600, background: "#F5F5F7", color: "#6E6E73" }}>
              #{t}
            </span>
          ))}
        </div>
      )}
    </>
  );
}
