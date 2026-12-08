"use client";

import Link from "next/link";
import { type Project } from "@/lib/data";

const tagVar: Record<string, string> = {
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

type Props = {
  name: string;
  tagline: string;
  status: string;
  skillChips: string[];
  featured: Project[];
};

export default function HomeClient({ name, tagline, status, skillChips, featured }: Props) {
  const [first, last] = name.split(" ");

  return (
    <>
      {/* ── Hero ── */}
      <section style={{
        minHeight: "calc(100vh - 64px)",
        display: "flex", alignItems: "center",
        padding: "80px 32px 64px",
      }}>
        <div style={{ maxWidth: "1120px", margin: "0 auto", width: "100%" }}>

          {/* Availability */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            color: "var(--avail)", fontSize: "12px", letterSpacing: "0.2px",
            backgroundColor: "var(--avail-dim)", border: "1px solid var(--avail-line)",
            borderRadius: "4px", padding: "5px 12px", marginBottom: "44px",
          }}>
            <span style={{ width: "5px", height: "5px", borderRadius: "50%", backgroundColor: "var(--avail)", display: "inline-block" }} />
            {status}
          </div>

          {/* Name */}
          <h1 style={{
            fontSize: "clamp(36px, 6vw, 68px)", fontWeight: 500, lineHeight: 1.08,
            letterSpacing: "-1.5px", color: "var(--text)", marginBottom: "10px",
          }}>
            {first}
          </h1>
          <h1 style={{
            fontSize: "clamp(36px, 6vw, 68px)", fontWeight: 500, lineHeight: 1.08,
            letterSpacing: "-1.5px", color: "var(--text-2)", marginBottom: "36px",
          }}>
            {last}
          </h1>

          <p style={{
            fontSize: "16px", color: "var(--text-2)", lineHeight: 1.8,
            maxWidth: "520px", marginBottom: "52px",
          }}>
            {tagline}
          </p>

          {/* CTAs */}
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "72px" }}>
            <Link href="/contact"
              style={{
                display: "inline-flex", alignItems: "center",
                fontSize: "13px", fontWeight: 500, color: "var(--text)",
                border: "1px solid var(--border-mid)", backgroundColor: "var(--bg-card)",
                padding: "11px 22px", borderRadius: "6px", transition: "border-color 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--accent)")}
              onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--border-mid)")}
            >
              Get in touch
            </Link>
            <Link href="/work"
              style={{
                display: "inline-flex", alignItems: "center",
                fontSize: "13px", fontWeight: 400, color: "var(--text-2)",
                padding: "11px 22px", borderRadius: "6px",
                border: "1px solid transparent", transition: "color 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--text-2)")}
            >
              View work &rarr;
            </Link>
          </div>

          {/* Skill chips */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
            {skillChips.map(s => (
              <span key={s} style={{
                fontSize: "11px", padding: "4px 11px", borderRadius: "4px",
                backgroundColor: "var(--bg-card)", border: "1px solid var(--border)",
                color: "var(--text-3)", letterSpacing: "0.2px",
              }}>{s}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div style={{ borderTop: "1px solid var(--border)" }} />

      {/* ── Featured work ── */}
      <section style={{ padding: "80px 32px" }}>
        <div style={{ maxWidth: "1120px", margin: "0 auto" }}>
          <div style={{
            display: "flex", justifyContent: "space-between",
            alignItems: "baseline", marginBottom: "40px", flexWrap: "wrap", gap: "12px",
          }}>
            <h2 style={{ fontSize: "13px", fontWeight: 500, color: "var(--text-2)", letterSpacing: "0.1px" }}>
              Selected work
            </h2>
            <Link href="/work"
              style={{ fontSize: "12px", color: "var(--text-3)", letterSpacing: "0.1px", transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--text-3)")}
            >
              All projects &rarr;
            </Link>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "1px", border: "1px solid var(--border)",
          }}>
            {featured.map(p => <ProjectCard key={p.id} project={p} />)}
          </div>
        </div>
      </section>
    </>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const color = tagVar[project.tag] ?? "var(--accent)";

  return (
    <div style={{
      backgroundColor: "var(--bg-card)", padding: "28px 28px 24px",
      display: "flex", flexDirection: "column", gap: "14px",
    }}>
      <span style={{ fontSize: "11px", fontWeight: 500, color, letterSpacing: "0.3px" }}>
        {project.tag}
      </span>
      <h3 style={{ fontSize: "15px", fontWeight: 500, color: "var(--text)", lineHeight: 1.4, letterSpacing: "-0.2px" }}>
        {project.title}
      </h3>
      <p style={{ fontSize: "13px", lineHeight: 1.75, color: "var(--text-2)", flex: 1 }}>
        {project.description}
      </p>
      {project.url && project.url !== "#" && (
        <a href={project.url} target="_blank" rel="noopener noreferrer"
          style={{
            display: "inline-flex", alignItems: "center", gap: "5px",
            fontSize: "12px", color: "var(--text-3)", marginTop: "4px", transition: "color 0.2s",
          }}
          onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
          onMouseLeave={e => (e.currentTarget.style.color = "var(--text-3)")}
        >
          Visit site
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17L17 7"/><path d="M7 7h10v10"/>
          </svg>
        </a>
      )}
    </div>
  );
}
