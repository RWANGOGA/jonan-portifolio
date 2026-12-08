"use client";

import { useState } from "react";
import { projects, type Project } from "@/lib/data";

const tagColor: Record<string, string> = {
  "Platform":   "var(--tag-platform)",
  "Full-stack": "var(--tag-full)",
  "Research":   "var(--tag-research)",
  "Health":     "var(--tag-health)",
  "Civic":      "var(--tag-civic)",
  "Web":        "var(--tag-web)",
  "Commerce":   "var(--tag-commerce)",
  "Education":  "var(--tag-edu)",
  "Tools":      "var(--tag-tools)",
};

const allTags = ["All", ...Array.from(new Set(projects.map(p => p.tag)))];

export default function WorkPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter(p => p.tag === active);

  return (
    <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "72px 32px 100px" }}>

      {/* ── Page header ── */}
      <p style={{
        fontSize: "11px", fontWeight: 500, letterSpacing: "1.2px",
        color: "var(--text-3)", textTransform: "uppercase", marginBottom: "32px",
      }}>
        Work
      </p>

      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: "24px", alignItems: "end", marginBottom: "64px",
      }} className="work-header">
        <h1 style={{
          fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 500,
          letterSpacing: "-1.2px", color: "var(--text)", lineHeight: 1.1,
        }}>
          Projects &amp;<br />research
        </h1>
        <p style={{
          fontSize: "14px", color: "var(--text-2)", lineHeight: 1.75,
          paddingBottom: "4px",
        }}>
          Products, systems, and research I&apos;ve designed, built, or led — spanning
          full-stack engineering, cloud infrastructure, cybersecurity, mobile, and
          machine learning.
        </p>
      </div>

      {/* ── Filter bar ── */}
      <div style={{
        display: "flex", flexWrap: "wrap", gap: "8px",
        paddingBottom: "32px", borderBottom: "1px solid var(--border)",
        marginBottom: "48px",
      }}>
        {allTags.map(tag => {
          const on = tag === active;
          return (
            <button key={tag} onClick={() => setActive(tag)} style={{
              fontSize: "12px", fontWeight: on ? 500 : 400,
              padding: "6px 16px", borderRadius: "2px",
              cursor: "pointer", border: "1px solid",
              borderColor: on ? "var(--border-mid)" : "var(--border)",
              backgroundColor: on ? "var(--bg-card)" : "transparent",
              color: on ? "var(--text)" : "var(--text-3)",
              letterSpacing: "0.15px",
              transition: "color 0.15s, border-color 0.15s, background-color 0.15s",
            }}>
              {tag}
            </button>
          );
        })}
      </div>

      {/* ── Card grid ── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "2px",
        backgroundColor: "var(--border)",
      }} className="work-grid">
        {filtered.map(p => <Card key={p.id} project={p} />)}
      </div>

      {/* ── Count ── */}
      <p style={{
        marginTop: "28px", fontSize: "11px",
        color: "var(--text-3)", letterSpacing: "0.3px",
      }}>
        {filtered.length} {filtered.length === 1 ? "project" : "projects"}
      </p>

      <style>{`
        @media (max-width: 720px) {
          .work-grid   { grid-template-columns: 1fr !important; }
          .work-header { grid-template-columns: 1fr !important; gap: 12px !important; }
        }
      `}</style>
    </div>
  );
}

/* ── Card ── */
function Card({ project }: { project: Project }) {
  const color = tagColor[project.tag] ?? "var(--accent)";
  const [hovered, setHovered] = useState(false);
  const hasLink = !!project.url && project.url !== "#";

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: hovered ? "var(--bg-input)" : "var(--bg-card)",
        padding: "32px 32px 28px",
        display: "flex",
        flexDirection: "column",
        gap: "0",
        transition: "background-color 0.18s",
        minHeight: "240px",
        position: "relative",
        cursor: hasLink ? "pointer" : "default",
      }}
    >
      {/* Whole card is clickable when the project has a live URL */}
      {hasLink && (
        <a
          href={project.url} target="_blank" rel="noopener noreferrer"
          aria-label={`Visit ${project.title}`}
          style={{ position: "absolute", inset: 0, zIndex: 1 }}
        />
      )}

      {/* Top row: tag + link arrow */}
      <div style={{
        display: "flex", justifyContent: "space-between",
        alignItems: "center", marginBottom: "20px",
      }}>
        <span style={{
          fontSize: "10px", fontWeight: 600,
          letterSpacing: "0.8px", textTransform: "uppercase",
          color, opacity: hovered ? 1 : 0.75,
          transition: "opacity 0.18s",
        }}>
          {project.tag}
        </span>

        {hasLink && (
        <span
          aria-hidden="true"
          style={{
            width: "28px", height: "28px",
            display: "flex", alignItems: "center", justifyContent: "center",
            border: "1px solid",
            borderColor: hovered ? "var(--border-mid)" : "var(--border)",
            borderRadius: "2px",
            color: hovered ? "var(--text)" : "var(--text-3)",
            transition: "border-color 0.18s, color 0.18s",
            flexShrink: 0,
          }}
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17L17 7"/><path d="M7 7h10v10"/>
          </svg>
        </span>
        )}
      </div>

      {/* Title */}
      <h3 style={{
        fontSize: "16px", fontWeight: 500, letterSpacing: "-0.3px",
        color: "var(--text)", lineHeight: 1.35, marginBottom: "14px",
      }}>
        {project.title}
      </h3>

      {/* Description */}
      <p style={{
        fontSize: "13px", lineHeight: 1.78,
        color: "var(--text-2)", flex: 1,
      }}>
        {project.description}
      </p>
    </div>
  );
}
