"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { type Project } from "@/lib/projects";
import ProjectCover from "@/components/ProjectCover";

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
      {/* ════════════════════════════════
          HERO
      ════════════════════════════════ */}
      <section style={{
        minHeight: "calc(100vh - 64px)",
        display: "flex", flexDirection: "column", justifyContent: "center",
        padding: "80px 32px 64px",
        position: "relative", overflow: "hidden",
      }}>

        {/* Subtle radial glow behind the name — gives depth without noise */}
        <div style={{
          position: "absolute", top: "30%", left: "50%",
          transform: "translate(-50%, -50%)",
          width: "700px", height: "400px", borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(111,169,155,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div style={{ maxWidth: "1120px", margin: "0 auto", width: "100%", position: "relative" }}>

          {/* Status badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            color: "var(--avail)", fontSize: "12px", fontWeight: 500, letterSpacing: "0.3px",
            backgroundColor: "var(--avail-dim)", border: "1px solid var(--avail-line)",
            borderRadius: "4px", padding: "6px 14px", marginBottom: "52px",
          }}>
            <span style={{
              width: "6px", height: "6px", borderRadius: "50%",
              backgroundColor: "var(--avail)", display: "inline-block",
            }} />
            {status}
          </div>

          {/* Name — two-tone, large */}
          <div style={{ marginBottom: "32px" }}>
            <h1 className="christmas-name" style={{
              fontSize: "clamp(52px, 9vw, 96px)", fontWeight: 700,
              lineHeight: 0.95, letterSpacing: "-3px", display: "block",
            }}>
              {first}
            </h1>
            <h1 className="christmas-name" style={{
              fontSize: "clamp(52px, 9vw, 96px)", fontWeight: 700,
              lineHeight: 0.95, letterSpacing: "-3px", display: "block",
            }}>
              {last}
            </h1>
          </div>

          {/* Title line */}
          <p style={{
            fontSize: "clamp(14px, 1.6vw, 18px)", color: "var(--text)",
            fontWeight: 600, letterSpacing: "-0.2px", marginBottom: "20px",
            maxWidth: "600px", lineHeight: 1.5,
          }}>
            Software Engineer — Full-Stack · Cloud · Cybersecurity · Machine Learning
          </p>

          {/* Tagline */}
          <p style={{
            fontSize: "15px", color: "var(--text-2)", lineHeight: 1.8,
            maxWidth: "520px", marginBottom: "56px",
          }}>
            {tagline}
          </p>

          {/* CTAs */}
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "80px" }}>
            <HoverLink href="/contact" primary>
              Get in touch
            </HoverLink>
            <HoverLink href="/work">
              View work →
            </HoverLink>
            <HoverLink href="/about">
              About me
            </HoverLink>
          </div>

          {/* Skill chips — brighter, larger */}
          <div>
            <p style={{
              fontSize: "10px", fontWeight: 700, letterSpacing: "1.2px",
              color: "var(--text-3)", textTransform: "uppercase", marginBottom: "12px",
            }}>
              Technologies
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {skillChips.map(s => (
                <span key={s} style={{
                  fontSize: "12px", padding: "5px 13px", borderRadius: "4px",
                  backgroundColor: "var(--bg-card)", border: "1px solid var(--border-mid)",
                  color: "var(--text)", letterSpacing: "0.1px", fontWeight: 500,
                }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          WHAT I DO — discipline strip
      ════════════════════════════════ */}
      <section style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div style={{
          maxWidth: "1120px", margin: "0 auto",
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
          gap: "0",
        }} className="strip-grid">
          {[
            { label: "Full-Stack", sub: "FastAPI · Next.js · React" },
            { label: "Cloud & DevOps", sub: "Docker · CI/CD · Nginx" },
            { label: "Cybersecurity", sub: "Pen testing · Secure arch." },
            { label: "Machine Learning", sub: "Vision · Speech · NLP" },
          ].map((item, i, arr) => (
            <div key={item.label} style={{
              padding: "28px 28px",
              borderRight: i < arr.length - 1 ? "1px solid var(--border)" : "none",
            }}>
              <p style={{
                fontSize: "14px", fontWeight: 500, color: "var(--text)",
                marginBottom: "6px", letterSpacing: "-0.2px",
              }}>
                {item.label}
              </p>
              <p style={{ fontSize: "12px", color: "var(--text-3)" }}>{item.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════
          FEATURED WORK
      ════════════════════════════════ */}
      <section style={{ padding: "88px 32px 100px" }}>
        <div style={{ maxWidth: "1120px", margin: "0 auto" }}>

          {/* Section header */}
          <div style={{
            display: "flex", justifyContent: "space-between",
            alignItems: "flex-end", marginBottom: "48px",
            flexWrap: "wrap", gap: "16px",
          }}>
            <div>
              <p style={{
                fontSize: "11px", fontWeight: 700, letterSpacing: "1.2px",
                color: "var(--text-3)", textTransform: "uppercase", marginBottom: "10px",
              }}>
                Selected work
              </p>
              <h2 style={{
                fontSize: "clamp(24px, 3.5vw, 36px)", fontWeight: 700,
                letterSpacing: "-0.8px", color: "var(--text)", lineHeight: 1.1,
              }}>
                Featured projects
              </h2>
            </div>
            <AllProjectsLink />
          </div>

          {/* Cards */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
          }} className="card-grid">
            {featured.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 860px) {
          .strip-grid { grid-template-columns: 1fr 1fr !important; }
          .card-grid  { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 560px) {
          .strip-grid { grid-template-columns: 1fr !important; }
          .card-grid  { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}

/* ── Hover link button ── */
function HoverLink({ href, children, primary }: {
  href: string; children: React.ReactNode; primary?: boolean;
}) {
  const [h, setH] = useState(false);
  return (
    <Link href={href}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        display: "inline-flex", alignItems: "center",
        fontSize: "13px", fontWeight: primary ? 600 : 400,
        padding: "12px 24px", borderRadius: "6px",
        transition: "all 0.2s",
        ...(primary ? {
          color: "var(--bg)",
          backgroundColor: h ? "var(--text)" : "var(--text-2)",
          border: "1px solid transparent",
        } : {
          color: h ? "var(--text)" : "var(--text-2)",
          backgroundColor: h ? "var(--bg-card-2)" : "var(--bg-card)",
          border: `1px solid ${h ? "var(--border-mid)" : "var(--border)"}`,
        }),
      }}
    >
      {children}
    </Link>
  );
}

/* ── "All projects" link ── */
function AllProjectsLink() {
  const [h, setH] = useState(false);
  return (
    <Link href="/work"
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        display: "inline-flex", alignItems: "center", gap: "6px",
        fontSize: "13px", fontWeight: 500,
        color: h ? "var(--text)" : "var(--text-2)",
        transition: "color 0.2s",
        paddingBottom: "2px",
        borderBottom: `1px solid ${h ? "var(--border-mid)" : "transparent"}`,
      }}
    >
      View all projects
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M12 5l7 7-7 7"/>
      </svg>
    </Link>
  );
}

/* ── Project card — varied shapes, mouse-track orb ── */
const cardShapes: React.CSSProperties[] = [
  { borderRadius: "0 32px 0 0" },
  { borderRadius: "0" },
  { borderRadius: "0 0 32px 0" },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const color = tagColor[project.tag] ?? "var(--accent)";
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);
  const shape = cardShapes[index % cardShapes.length];
  const hasLink = !!project.url && project.url !== "#";

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = ref.current?.getBoundingClientRect();
    if (r) setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
  }

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={onMove}
      style={{
        position: "relative", overflow: "hidden",
        backgroundColor: hovered ? "var(--bg-card-2)" : "var(--bg-card)",
        border: `1px solid ${hovered ? "var(--border-mid)" : "var(--border)"}`,
        padding: "28px 26px 24px",
        display: "flex", flexDirection: "column", gap: "14px",
        transition: "background-color 0.2s, border-color 0.2s",
        cursor: hasLink ? "pointer" : "default", minHeight: "220px",
        ...shape,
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

      {/* Light orb */}
      {hovered && (
        <div style={{
          position: "absolute", pointerEvents: "none",
          width: "240px", height: "240px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(111,169,155,0.07) 0%, transparent 65%)",
          left: pos.x - 120, top: pos.y - 120,
          transition: "left 0.04s linear, top 0.04s linear",
        }} />
      )}

      {/* Tag */}
      <span style={{
        fontSize: "11px", fontWeight: 700, letterSpacing: "0.5px",
        color, textTransform: "uppercase",
        opacity: hovered ? 1 : 0.8, transition: "opacity 0.2s",
      }}>
        {project.tag}
      </span>

      {/* Cover */}
      <ProjectCover src={project.coverImage} alt={project.title} />

      {/* Title */}
      <h3 style={{
        fontSize: "16px", fontWeight: 700, letterSpacing: "-0.3px",
        color: hovered ? "var(--text)" : "var(--text)",
        lineHeight: 1.35,
      }}>
        {project.title}
      </h3>

      {/* Description */}
      <p style={{
        fontSize: "13px", lineHeight: 1.78, flex: 1,
        color: hovered ? "var(--text-2)" : "var(--text-3)",
        transition: "color 0.25s",
      }}>
        {project.description}
      </p>

      {/* Link hint — the whole card is the clickable target */}
      {hasLink && (
        <span
          aria-hidden="true"
          style={{
            display: "inline-flex", alignItems: "center", gap: "5px",
            fontSize: "12px", fontWeight: 500,
            color: hovered ? "var(--text-2)" : "var(--text-3)",
            marginTop: "4px", transition: "color 0.2s",
          }}
        >
          Visit site
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17L17 7"/><path d="M7 7h10v10"/>
          </svg>
        </span>
      )}
    </div>
  );
}
