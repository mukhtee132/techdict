"use client";

import { useState } from "react";
import { techTerms, CATEGORIES } from "@/data/terms";
import TermCard from "@/components/TermCard";

export default function CategoriesPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const activeTerms = selected ? techTerms.filter((t) => t.category === selected) : [];

  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "40px 24px 80px" }}>
      <div className="fade-up" style={{ marginBottom: "40px" }}>
        <h1 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: "800", marginBottom: "12px" }}>
          Browse Categories
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "16px" }}>
          Explore tech terms organized by domain.
        </p>
      </div>

      {/* Category grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
        gap: "16px",
        marginBottom: "48px",
      }}>
        {CATEGORIES.map((cat, i) => {
          const count = techTerms.filter((t) => t.category === cat.name).length;
          const isActive = selected === cat.name;
          return (
            <button
              key={cat.name}
              onClick={() => setSelected(isActive ? null : cat.name)}
              className="card fade-up"
              style={{
                padding: "24px",
                cursor: "pointer",
                textAlign: "left",
                border: `1px solid ${isActive ? cat.color : "var(--border)"}`,
                background: isActive ? cat.color + "11" : "var(--surface)",
                animationDelay: `${i * 60}ms`,
                opacity: 0,
              }}
            >
              <div style={{ fontSize: "32px", marginBottom: "12px" }}>{cat.emoji}</div>
              <h3 style={{
                fontFamily: "Syne, sans-serif", fontWeight: "700", fontSize: "18px",
                color: isActive ? cat.color : "var(--text)", marginBottom: "4px",
              }}>
                {cat.name}
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "13px" }}>
                {count} term{count !== 1 ? "s" : ""}
              </p>
            </button>
          );
        })}
      </div>

      {/* Terms for selected category */}
      {selected && (
        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
            <h2 style={{ fontWeight: "700", fontSize: "22px" }}>
              {CATEGORIES.find((c) => c.name === selected)?.emoji} {selected}
            </h2>
            <span style={{ color: "var(--text-muted)", fontSize: "14px" }}>
              {activeTerms.length} terms
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "16px" }}>
            {activeTerms.map((term, i) => (
              <TermCard key={term.id} term={term} delay={i * 50} />
            ))}
          </div>
        </div>
      )}

      {!selected && (
        <div style={{ textAlign: "center", padding: "40px", color: "var(--text-muted)", fontSize: "15px" }}>
          👆 Click a category to browse its terms
        </div>
      )}
    </div>
  );
}