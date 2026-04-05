"use client";

import Link from "next/link";
import { useBookmarks } from "@/context/BookmarksContext";
import { techTerms } from "@/data/terms";
import TermCard from "@/components/TermCard";
import { BookmarkX } from "lucide-react";

export default function BookmarksPage() {
  const { bookmarks } = useBookmarks();
  const bookmarkedTerms = techTerms.filter((t) => bookmarks.includes(t.slug));

  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "40px 24px 80px" }}>
      <div className="fade-up" style={{ marginBottom: "40px" }}>
        <h1 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: "800", marginBottom: "12px" }}>
          Your Bookmarks
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "16px" }}>
          {bookmarkedTerms.length > 0
            ? `${bookmarkedTerms.length} term${bookmarkedTerms.length !== 1 ? "s" : ""} saved`
            : "Terms you bookmark will appear here."}
        </p>
      </div>

      {bookmarkedTerms.length > 0 ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "16px" }}>
          {bookmarkedTerms.map((term, i) => (
            <TermCard key={term.id} term={term} delay={i * 50} />
          ))}
        </div>
      ) : (
        <div style={{
          textAlign: "center", padding: "80px 20px",
          border: "1px dashed var(--border)", borderRadius: "20px",
        }}>
          <BookmarkX size={48} color="var(--text-muted)" style={{ margin: "0 auto 16px" }} />
          <h3 style={{ color: "var(--text)", marginBottom: "8px" }}>No bookmarks yet</h3>
          <p style={{ color: "var(--text-muted)", marginBottom: "24px" }}>
            Browse terms and click the bookmark icon to save them here.
          </p>
          <Link href="/" style={{ color: "var(--accent4)", textDecoration: "none", fontWeight: "600" }}>
            Explore terms →
          </Link>
        </div>
      )}
    </div>
  );
}