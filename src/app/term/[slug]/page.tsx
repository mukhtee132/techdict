"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Bookmark, BookmarkCheck, ArrowLeft } from "lucide-react";
import { techTerms, CATEGORIES } from "@/data/terms";
import { useBookmarks } from "@/context/BookmarksContext";

export default function TermPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const { toggleBookmark, isBookmarked } = useBookmarks();

  const term = techTerms.find((t) => t.slug === slug);
  const bookmarked = term ? isBookmarked(term.slug) : false;
  const cat = term ? CATEGORIES.find((c) => c.name === term.category) : null;

  if (!term) {
    return (
      <div style={{ maxWidth: "700px", margin: "80px auto", padding: "0 24px", textAlign: "center" }}>
        <div style={{ fontSize: "64px", marginBottom: "16px" }}>🤔</div>
        <h2 style={{ marginBottom: "12px" }}>Term not found</h2>
        <p style={{ color: "var(--text-muted)", marginBottom: "24px" }}>We don&apos;t have this term yet.</p>
        <Link href="/submit" style={{ color: "var(--accent4)" }}>Submit it →</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 24px 80px" }}>
      {/* Back button */}
      <button
        onClick={() => router.back()}
        style={{
          display: "flex", alignItems: "center", gap: "8px",
          background: "none", border: "none", color: "var(--text-muted)",
          cursor: "pointer", fontSize: "14px", marginBottom: "32px", padding: "0",
        }}
      >
        <ArrowLeft size={16} /> Back
      </button>

      {/* Header */}
      <div className="card fade-up" style={{ padding: "32px", marginBottom: "24px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "16px" }}>
          <div>
            <span className="pill" style={{
              background: cat ? cat.color + "22" : "#ffffff11",
              color: cat?.color || "#fff",
              border: `1px solid ${cat?.color || "#fff"}44`,
              marginBottom: "12px",
              display: "inline-flex",
            }}>
              {cat?.emoji} {term.category}
            </span>
            <h1 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: "800", lineHeight: "1.1" }}>
              {term.term}
            </h1>
          </div>
          <button
            onClick={() => toggleBookmark(term.slug)}
            style={{
              background: bookmarked ? "rgba(255,230,109,0.1)" : "var(--surface2)",
              border: `1px solid ${bookmarked ? "rgba(255,230,109,0.3)" : "var(--border)"}`,
              borderRadius: "12px", padding: "10px", cursor: "pointer",
              color: bookmarked ? "var(--accent3)" : "var(--text-muted)",
              transition: "all 0.2s",
            }}
          >
            {bookmarked ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
          </button>
        </div>
        <p style={{ fontSize: "18px", lineHeight: "1.7", color: "var(--text-muted)" }}>
          {term.shortDef}
        </p>
      </div>

      {/* Example */}
      {term.example && (
        <div className="card fade-up" style={{ padding: "24px", marginBottom: "24px", borderLeft: "3px solid var(--accent4)" }}>
          <div style={{ fontSize: "12px", fontWeight: "600", color: "var(--accent4)", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "1px" }}>
            Example
          </div>
          <p style={{ color: "var(--text)", lineHeight: "1.6", fontStyle: "italic" }}>
            &ldquo;{term.example}&rdquo;
          </p>
        </div>
      )}

      {/* Related terms */}
      {term.relatedTerms.length > 0 && (
        <div className="fade-up">
          <h3 style={{ marginBottom: "12px", fontSize: "16px", color: "var(--text-muted)", fontWeight: "600" }}>
            Related Terms
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {term.relatedTerms.map((related) => {
              const relatedTerm = techTerms.find(
                (t) => t.term.toLowerCase() === related.toLowerCase()
              );
              return relatedTerm ? (
                <Link
                  key={related}
                  href={`/term/${relatedTerm.slug}`}
                  style={{
                    padding: "8px 16px", borderRadius: "10px",
                    border: "1px solid var(--border)", color: "var(--text)",
                    textDecoration: "none", fontSize: "14px",
                    background: "var(--surface)", transition: "all 0.2s",
                    display: "inline-block",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--accent4)";
                    (e.currentTarget as HTMLElement).style.color = "var(--accent4)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                    (e.currentTarget as HTMLElement).style.color = "var(--text)";
                  }}
                >
                  {related}
                </Link>
              ) : (
                <span
                  key={related}
                  style={{
                    padding: "8px 16px", borderRadius: "10px",
                    border: "1px solid var(--border)", color: "var(--text-muted)",
                    fontSize: "14px", background: "var(--surface)",
                  }}
                >
                  {related}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}