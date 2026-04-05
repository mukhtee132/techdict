"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, BookOpen, Tag, Plus } from "lucide-react";
import { useBookmarks } from "@/context/BookmarksContext";

export default function Navbar() {
  const pathname = usePathname();
  const { bookmarks } = useBookmarks();

  const links = [
    { href: "/", label: "Search", icon: BookOpen },
    { href: "/categories", label: "Categories", icon: Tag },
    { href: "/bookmarks", label: "Bookmarks", icon: Bookmark, count: bookmarks.length },
    { href: "/submit", label: "Submit", icon: Plus },
  ];

  return (
    <nav style={{
      background: "rgba(10, 10, 15, 0.8)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid var(--border)",
      position: "sticky",
      top: 0,
      zIndex: 100,
    }}>
      <div style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "0 24px",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <Link href="/" style={{ textDecoration: "none" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              background: "linear-gradient(135deg, var(--accent4), var(--accent2))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "16px",
              fontWeight: "800",
              fontFamily: "Syne, sans-serif",
              color: "#fff",
            }}>T</div>
            <span style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: "700",
              fontSize: "18px",
              color: "var(--text)",
            }}>TechDict</span>
          </div>
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          {links.map(({ href, label, icon: Icon, count }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href} style={{ textDecoration: "none" }}>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "8px 14px",
                  borderRadius: "10px",
                  fontSize: "14px",
                  fontWeight: active ? "600" : "400",
                  color: active ? "var(--accent4)" : "var(--text-muted)",
                  background: active ? "rgba(167, 139, 250, 0.1)" : "transparent",
                  transition: "all 0.2s ease",
                  cursor: "pointer",
                }}>
                  <Icon size={15} />
                  <span>{label}</span>
                  {count !== undefined && count > 0 && (
                    <span style={{
                      background: "var(--accent1)",
                      color: "#fff",
                      borderRadius: "100px",
                      padding: "1px 7px",
                      fontSize: "11px",
                      fontWeight: "700",
                    }}>{count}</span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}