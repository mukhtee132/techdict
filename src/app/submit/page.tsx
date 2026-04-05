"use client";

import { useState } from "react";
import { CheckCircle, Send } from "lucide-react";
import { CATEGORIES } from "@/data/terms";

export default function SubmitPage() {
  const [form, setForm] = useState({
    term: "",
    definition: "",
    category: "",
    example: "",
    relatedTerms: "",
  });
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {
    if (!form.term || !form.definition || !form.category) return;
    setStatus("success");
    setForm({ term: "", definition: "", category: "", example: "", relatedTerms: "" });
  };

  const inputStyle = {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "12px",
    fontSize: "15px",
    background: "var(--surface2)",
    border: "1px solid var(--border)",
    color: "var(--text)",
    fontFamily: "DM Sans, sans-serif",
    outline: "none",
    transition: "border-color 0.2s",
  };

  const labelStyle = {
    display: "block",
    fontSize: "13px",
    fontWeight: "600",
    color: "var(--text-muted)",
    marginBottom: "8px",
    textTransform: "uppercase" as const,
    letterSpacing: "0.5px",
  };

  return (
    <div style={{ maxWidth: "640px", margin: "0 auto", padding: "40px 24px 80px" }}>
      <div className="fade-up" style={{ marginBottom: "40px" }}>
        <h1 style={{ fontSize: "clamp(28px, 5vw, 40px)", fontWeight: "800", marginBottom: "12px" }}>
          Submit a Term
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "16px" }}>
          Know a tech term we&apos;re missing? Add it to the dictionary.
        </p>
      </div>

      {status === "success" ? (
        <div className="card fade-up" style={{ padding: "48px", textAlign: "center" }}>
          <CheckCircle size={48} color="var(--accent2)" style={{ margin: "0 auto 16px" }} />
          <h3 style={{ marginBottom: "8px", fontSize: "20px" }}>Term submitted!</h3>
          <p style={{ color: "var(--text-muted)", marginBottom: "24px" }}>
            Thanks for contributing. We&apos;ll review and add it soon.
          </p>
          <button className="btn-outline" onClick={() => setStatus("idle")}>
            Submit another
          </button>
        </div>
      ) : (
        <div className="card fade-up" style={{ padding: "32px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div>
              <label style={labelStyle}>Term *</label>
              <input
                name="term"
                value={form.term}
                onChange={handleChange}
                placeholder="e.g. WebSocket"
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "var(--accent4)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
              />
            </div>

            <div>
              <label style={labelStyle}>Definition *</label>
              <textarea
                name="definition"
                value={form.definition}
                onChange={handleChange}
                placeholder="A concise, clear definition of the term..."
                rows={4}
                style={{ ...inputStyle, resize: "vertical" }}
                onFocus={(e) => (e.target.style.borderColor = "var(--accent4)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
              />
            </div>

            <div>
              <label style={labelStyle}>Category *</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                style={{ ...inputStyle, cursor: "pointer" }}
                onFocus={(e) => (e.target.style.borderColor = "var(--accent4)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
              >
                <option value="">Select a category</option>
                {CATEGORIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.emoji} {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={labelStyle}>
                Example <span style={{ opacity: 0.5, fontWeight: 400 }}>(optional)</span>
              </label>
              <input
                name="example"
                value={form.example}
                onChange={handleChange}
                placeholder="A real-world use case or sentence..."
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "var(--accent4)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
              />
            </div>

            <div>
              <label style={labelStyle}>
                Related Terms <span style={{ opacity: 0.5, fontWeight: 400 }}>(optional)</span>
              </label>
              <input
                name="relatedTerms"
                value={form.relatedTerms}
                onChange={handleChange}
                placeholder="e.g. HTTP, Socket.IO, REST (comma-separated)"
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "var(--accent4)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
              />
            </div>

            <button
              className="btn-primary"
              onClick={handleSubmit}
              disabled={!form.term || !form.definition || !form.category}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                opacity: (!form.term || !form.definition || !form.category) ? 0.5 : 1,
              }}
            >
              <Send size={16} />
              Submit Term
            </button>
          </div>
        </div>
      )}
    </div>
  );
}