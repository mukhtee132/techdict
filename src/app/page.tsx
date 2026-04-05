"use client";

import { useState, useMemo } from "react";
import { Search, Zap } from "lucide-react";
import { techTerms, CATEGORIES } from "@/data/terms";
import TermCard from "@/components/TermCard";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(() => {
    return techTerms.filter((t) => {
      const matchesQuery =
        !query ||
        t.term.toLowerCase().includes(query.toLowerCase()) ||
        t.shortDef.toLowerCase().includes(query.toLowerCase()) ||
        t.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase()));
      const matchesCat = activeCategory === "All" || t.category === activeCategory;
      return matchesQuery && matchesCat;
    });
  }, [query, activeCategory]);

  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "40px 24px 80px" }}>
      <div style={{ textAlign: "center", marginBottom: "48px" }} className="fade-up">
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          padding: "6px 16px",
          background: "rgba(167, 139, 250, 0.1)",
          border: "1px solid rgba(167, 139, 250, 0.3)",
          borderRadius: "100px", marginBottom: "24px",
          fontSize: "13px", color: "var(--accent4)", fontWeight: "500",
        }}>
          <Zap size={13} /> {techTerms.length}+ tech terms and counting
        </div>
        <h1 style={{
          fontSize: "clamp(36px, 6vw, 64px)", fontWeight: "800", lineHeight: "1.1",
          marginBottom: "16px",
          background: "linear-gradient(135deg, var(--text) 40%, var(--accent4))",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
        }}>
          The Developer&apos;s<br />Dictionary
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "18px", maxWidth: "500px", margin: "0 auto" }}>
          Search any tech term — from APIs to Zero-day vulnerabilities.
        </p>
      </div>

      <div style={{ position: "relative", maxWidth: "600px", margin: "0 auto 40px" }} className="fade-up">
        <Search size={18} style={{
          position: "absolute", left: "18px", top: "50%",
          transform: "translateY(-50%)", color: "var(--text-muted)",
        }} />
        <input
          type="text"
          placeholder="Search for any tech term..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-input"
          style={{ width: "100%", padding: "16px 18px 16px 50px", borderRadius: "14px", fontSize: "16px" }}
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            style={{
              position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)",
              background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: "18px",
            }}
          >✕</button>
        )}
      </div>

      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center", marginBottom: "40px" }} className="fade-up">
        {["All", ...CATEGORIES.map((c) => c.name)].map((cat) => {
          const catObj = CATEGORIES.find((c) => c.name === cat);
          const active = activeCategory === cat;
          return (
            <button key={cat} onClick={() => setActiveCategory(cat)} style={{
              padding: "8px 16px", borderRadius: "100px",
              border: `1px solid ${active ? (catObj?.color || "var(--accent4)") : "var(--border)"}`,
              background: active ? (catObj ? catObj.color + "22" : "rgba(167,139,250,0.1)") : "transparent",
              color: active ? (catObj?.color || "var(--accent4)") : "var(--text-muted)",
              cursor: "pointer", fontSize: "13px",
              fontWeight: active ? "600" : "400",
              transition: "all 0.2s ease",
            }}>
              {catObj?.emoji} {cat}
            </button>
          );
        })}
      </div>

      <div style={{ color: "var(--text-muted)", fontSize: "13px", marginBottom: "20px" }}>
        {filtered.length} term{filtered.length !== 1 ? "s" : ""} found
        {query && <span> for &quot;<strong style={{ color: "var(--text)" }}>{query}</strong>&quot;</span>}
      </div>

      {filtered.length > 0 ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "16px" }}>
          {filtered.map((term, i) => <TermCard key={term.id} term={term} delay={i * 40} />)}
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "80px 20px", color: "var(--text-muted)" }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
          <h3 style={{ color: "var(--text)", marginBottom: "8px" }}>No terms found</h3>
          <p>Try a different search or <a href="/submit" style={{ color: "var(--accent4)" }}>submit a new term</a>.</p>
        </div>
      )}
    </div>
  );
}