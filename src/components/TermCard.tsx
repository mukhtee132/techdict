"use client";

import Link from "next/link";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { TechTerm, CATEGORIES } from "@/data/terms";
import { useBookmarks } from "@/context/BookmarksContext";

interface TermCardProps {
  term: TechTerm;
  delay?: number;
}

export default function TermCard({ term, delay = 0 }: TermCardProps) {
  const { toggleBookmark, isBookmarked } = useBookmarks();
  const bookmarked = isBookmarked(term.slug);
  const cat = CATEGORIES.find((c) => c.name === term.category);

  return (
    <div
      className="card fade-up"
      style={{
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        animationDelay: `${delay}ms`,
        opacity: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px" }}>
        <Link href={`/term/${term.slug}`} style={{ textDecoration: "none", flex: 1 }}>
          <h3
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: "700",
              fontSize: "18px",
              color: "var(--text)",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent4)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text)")}
          >
            {term.term}
          </h3>
        </Link>
        <button
          onClick={() => toggleBookmark(term.slug)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: bookmarked ? "var(--accent3)" : "var(--text-muted)",
            padding: "4px",
            transition: "all 0.2s",
            flexShrink: 0,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.2)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          {bookmarked ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
        </button>
      </div>

      <p style={{ color: "var(--text-muted)", fontSize: "14px", lineHeight: "1.6" }}>
        {term.shortDef.length > 100 ? term.shortDef.slice(0, 100) + "..." : term.shortDef}
      </p>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span
          className="pill"
          style={{
            background: cat ? cat.color + "22" : "#ffffff11",
            color: cat?.color || "#fff",
            border: `1px solid ${cat?.color || "#fff"}44`,
          }}
        >
          {cat?.emoji} {term.category}
        </span>
        <Link
          href={`/term/${term.slug}`}
          style={{ fontSize: "13px", color: "var(--accent4)", textDecoration: "none", fontWeight: "500" }}
        >
          Learn more →
        </Link>
      </div>
    </div>
  );
}