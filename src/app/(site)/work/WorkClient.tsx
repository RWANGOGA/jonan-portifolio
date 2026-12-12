"use client";

import { useEffect, useRef, useState } from "react";
import { type Project } from "@/lib/projects";
import ProjectCover from "@/components/ProjectCover";

/* ── tag colours ── */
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



/* ── scroll reveal hook ── */
function useReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

/* ── light orb ── */
function Orb({ x, y, size = 240 }: { x: number; y: number; size?: number }) {
  return (
    <div style={{
      position: "absolute", pointerEvents: "none",
      width: size, height: size, borderRadius: "50%",
      background: `radial-gradient(circle, rgba(111,169,155,0.07) 0%, transparent 68%)`,
      left: x - size / 2, top: y - size / 2,
      transition: "left 0.04s linear, top 0.04s linear",
    }} />
  );
}

/* ═══════════════════════════════════════
   CARD VARIANTS
═══════════════════════════════════════ */

/* 1 — Featured (full-width hero card) */
function FeaturedCard({ project }: { project: Project }) {
  const color = tagColor[project.tag] ?? "var(--accent)";
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);
  const { ref: revealRef, visible } = useReveal(0.08);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = ref.current?.getBoundingClientRect();
    if (r) setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
  }

  const inner = (
    <div ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={onMove}
      style={{
        position: "relative", overflow: "hidden",
        backgroundColor: hovered ? "var(--bg-card-2)" : "var(--bg-card)",
        border: `1px solid ${hovered ? "var(--border-mid)" : "var(--border)"}`,
        borderRadius: "0 48px 0 0",
        padding: "48px 48px 40px",
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px",
        alignItems: "end", minHeight: "280px",
        transition: "background-color 0.2s, border-color 0.2s",
        cursor: project.url ? "pointer" : "default",
      }}
    >
      {hovered && <Orb x={pos.x} y={pos.y} size={360} />}

      {project.coverImage && (
        <div style={{ gridColumn: "1 / -1" }}>
          <ProjectCover src={project.coverImage} alt={project.title} sizes="(max-width: 720px) 100vw, 1056px" priority />
        </div>
      )}

      {/* Left — number + title */}
      <div>
        <span style={{
          display: "block", fontSize: "10px", fontWeight: 700,
          letterSpacing: "1.2px", color, textTransform: "uppercase",
          marginBottom: "20px", opacity: hovered ? 1 : 0.7, transition: "opacity 0.2s",
        }}>
          {project.tag}
        </span>
        <h2 style={{
          fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 700,
          letterSpacing: "-0.6px", lineHeight: 1.2,
          color: "var(--text)",
        }}>
          {project.title}
        </h2>
      </div>

      {/* Right — description + link */}
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: "20px" }}>
        <p style={{
          fontSize: "14px", lineHeight: 1.8,
          color: hovered ? "var(--text-2)" : "var(--text-3)",
          transition: "color 0.25s",
        }}>
          {project.description}
        </p>
        {project.url && (
          <span style={{
            display: "inline-flex", alignItems: "center", gap: "7px",
            fontSize: "12px", fontWeight: 500,
            color: hovered ? "var(--text)" : "var(--text-3)",
            transition: "color 0.2s",
          }}>
            Visit site
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7"/><path d="M7 7h10v10"/>
            </svg>
          </span>
        )}
      </div>
    </div>
  );

  return (
    <div ref={revealRef} style={{
      gridColumn: "1 / -1",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(20px)",
      transition: "opacity 0.6s ease, transform 0.6s ease",
    }}>
      {project.url
        ? <a href={project.url} target="_blank" rel="noopener noreferrer" style={{ display: "block", textDecoration: "none" }}>{inner}</a>
        : inner
      }
    </div>
  );
}

/* 2 — Tall card (portrait, single column) */
function TallCard({ project, delay = 0 }: { project: Project; delay?: number }) {
  const color = tagColor[project.tag] ?? "var(--accent)";
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);
  const { ref: revealRef, visible } = useReveal(0.1);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = ref.current?.getBoundingClientRect();
    if (r) setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
  }

  const inner = (
    <div ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={onMove}
      style={{
        position: "relative", overflow: "hidden",
        backgroundColor: hovered ? "var(--bg-card-2)" : "var(--bg-card)",
        border: `1px solid ${hovered ? "var(--border-mid)" : "var(--border)"}`,
        borderRadius: "0 0 40px 0",
        padding: "32px 28px 28px",
        display: "flex", flexDirection: "column", gap: "14px",
        minHeight: "320px",
        transition: "background-color 0.2s, border-color 0.2s",
        cursor: project.url ? "pointer" : "default",
      }}
    >
      {hovered && <Orb x={pos.x} y={pos.y} />}
      {project.coverImage && <ProjectCover src={project.coverImage} alt={project.title} />}
      <span style={{
        fontSize: "10px", fontWeight: 700, letterSpacing: "1px",
        color, textTransform: "uppercase",
        opacity: hovered ? 1 : 0.7, transition: "opacity 0.2s",
      }}>{project.tag}</span>
      <h3 style={{
        fontSize: "17px", fontWeight: 700, letterSpacing: "-0.3px",
        lineHeight: 1.3, color: "var(--text)",
      }}>{project.title}</h3>
      <p style={{
        fontSize: "13px", lineHeight: 1.78, flex: 1,
        color: hovered ? "var(--text-2)" : "var(--text-3)",
        transition: "color 0.25s",
      }}>{project.description}</p>
      {project.url && (
        <span style={{
          display: "inline-flex", alignItems: "center", gap: "5px",
          fontSize: "12px", fontWeight: 500,
          color: hovered ? "var(--text-2)" : "var(--text-3)",
          transition: "color 0.2s", marginTop: "4px",
        }}>
          Visit site
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17L17 7"/><path d="M7 7h10v10"/>
          </svg>
        </span>
      )}
    </div>
  );

  return (
    <div ref={revealRef} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(22px)",
      transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
    }}>
      {project.url
        ? <a href={project.url} target="_blank" rel="noopener noreferrer" style={{ display: "block", textDecoration: "none" }}>{inner}</a>
        : inner
      }
    </div>
  );
}

/* 3 — Wide card (spans 2 columns, horizontal layout) */
function WideCard({ project, delay = 0 }: { project: Project; delay?: number }) {
  const color = tagColor[project.tag] ?? "var(--accent)";
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);
  const { ref: revealRef, visible } = useReveal(0.1);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = ref.current?.getBoundingClientRect();
    if (r) setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
  }

  const inner = (
    <div ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={onMove}
      style={{
        position: "relative", overflow: "hidden",
        backgroundColor: hovered ? "var(--bg-card-2)" : "var(--bg-card)",
        border: `1px solid ${hovered ? "var(--border-mid)" : "var(--border)"}`,
        borderRadius: "40px 0 0 0",
        padding: "32px 36px",
        display: "grid", gridTemplateColumns: "1fr 2fr", gap: "36px",
        alignItems: "center", minHeight: "180px",
        transition: "background-color 0.2s, border-color 0.2s",
        cursor: project.url ? "pointer" : "default",
      }}
    >
      {hovered && <Orb x={pos.x} y={pos.y} size={300} />}
      {project.coverImage && (
        <div style={{ gridColumn: "1 / -1" }}>
          <ProjectCover src={project.coverImage} alt={project.title} sizes="(max-width: 720px) 100vw, 1056px" />
        </div>
      )}
      <div>
        <span style={{
          display: "block", fontSize: "10px", fontWeight: 700,
          letterSpacing: "1px", color, textTransform: "uppercase",
          marginBottom: "10px", opacity: hovered ? 1 : 0.7, transition: "opacity 0.2s",
        }}>{project.tag}</span>
        <h3 style={{
          fontSize: "16px", fontWeight: 700, letterSpacing: "-0.3px",
          lineHeight: 1.3, color: "var(--text)",
        }}>{project.title}</h3>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <p style={{
          fontSize: "13px", lineHeight: 1.75,
          color: hovered ? "var(--text-2)" : "var(--text-3)",
          transition: "color 0.25s",
        }}>{project.description}</p>
        {project.url && (
          <span style={{
            display: "inline-flex", alignItems: "center", gap: "5px",
            fontSize: "12px", fontWeight: 500,
            color: hovered ? "var(--text-2)" : "var(--text-3)",
            transition: "color 0.2s",
          }}>
            Visit site
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7"/><path d="M7 7h10v10"/>
            </svg>
          </span>
        )}
      </div>
    </div>
  );

  return (
    <div ref={revealRef} style={{
      gridColumn: "1 / -1",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(22px)",
      transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
    }}>
      {project.url
        ? <a href={project.url} target="_blank" rel="noopener noreferrer" style={{ display: "block", textDecoration: "none" }}>{inner}</a>
        : inner
      }
    </div>
  );
}

/* 4 — Compact card (no URL, research/civic/tools) */
function CompactCard({ project, delay = 0, shape = "sq" }: {
  project: Project; delay?: number; shape?: "sq" | "tl" | "br" | "bl";
}) {
  const color = tagColor[project.tag] ?? "var(--accent)";
  const [hovered, setHovered] = useState(false);
  const { ref: revealRef, visible } = useReveal(0.1);

  const radii: Record<string, string> = {
    sq: "0",
    tl: "40px 0 0 0",
    br: "0 0 40px 0",
    bl: "0 0 0 40px",
  };

  return (
    <div ref={revealRef} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(22px)",
      transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
    }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          backgroundColor: hovered ? "var(--bg-card-2)" : "var(--bg-card)",
          border: `1px solid ${hovered ? "var(--border-mid)" : "var(--border)"}`,
          borderRadius: radii[shape],
          padding: "28px 26px",
          display: "flex", flexDirection: "column", gap: "12px",
          minHeight: "200px",
          transition: "background-color 0.2s, border-color 0.2s",
        }}
      >
        {project.coverImage && <ProjectCover src={project.coverImage} alt={project.title} />}
        <span style={{
          fontSize: "10px", fontWeight: 700, letterSpacing: "1px",
          color, textTransform: "uppercase",
          opacity: hovered ? 1 : 0.65, transition: "opacity 0.2s",
        }}>{project.tag}</span>
        <h3 style={{
          fontSize: "15px", fontWeight: 700, letterSpacing: "-0.2px",
          lineHeight: 1.35, color: "var(--text)",
        }}>{project.title}</h3>
        <p style={{
          fontSize: "13px", lineHeight: 1.75, flex: 1,
          color: hovered ? "var(--text-2)" : "var(--text-3)",
          transition: "color 0.25s",
        }}>{project.description}</p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   LAYOUT ENGINE
   Assigns a card variant to each project
   based on position to create visual rhythm
═══════════════════════════════════════ */
type Variant = "featured" | "tall" | "wide" | "compact";

function getVariant(index: number, hasUrl: boolean): Variant {
  if (index === 0) return "featured";
  if (index % 7 === 0) return "featured";
  if (!hasUrl && index % 3 === 0) return "compact";
  if (index % 5 === 0) return "wide";
  return "tall";
}

const compactShapes: Array<"sq" | "tl" | "br" | "bl"> = ["tl", "sq", "br", "bl", "tl", "br"];

/* ═══════════════════════════════════════
   PAGE
═══════════════════════════════════════ */
export default function WorkClient({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState("All");
  const allTags = ["All", ...Array.from(new Set(projects.map(p => p.tag)))];
  const filtered = active === "All" ? projects : projects.filter(p => p.tag === active);

  // Precompute each card's variant (and compact shape) so rendering stays pure.
  let compactIndex = 0;
  const cards = filtered.map((p, i) => {
    const variant = getVariant(i, !!p.url && p.url !== "#");
    return {
      project: p,
      variant,
      delay: (i % 4) * 70,
      shape:
        variant === "compact"
          ? compactShapes[compactIndex++ % compactShapes.length]
          : undefined,
    };
  });

  return (
    <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "72px 32px 100px", position: "relative", zIndex: 1 }}>

      {/* Christmas background wash */}
      <div aria-hidden className="xmas-layer">
        <span className="xmas-glow xmas-glow-red" />
        <span className="xmas-glow xmas-glow-green" />
      </div>

      {/* Header */}
      <p style={{
        fontSize: "11px", fontWeight: 500, letterSpacing: "1.2px",
        color: "var(--text-3)", textTransform: "uppercase", marginBottom: "32px",
      }}>Work</p>

      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: "24px", alignItems: "end", marginBottom: "64px",
      }} className="work-header">
        <h1 style={{
          fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 700,
          letterSpacing: "-1.4px", color: "var(--text)", lineHeight: 1.08,
        }}>
          Projects &amp;<br />research
        </h1>
        <p style={{ fontSize: "14px", color: "var(--text-2)", lineHeight: 1.75 }}>
          Products, systems, and research I&apos;ve designed, built, or led — spanning
          full-stack engineering, cloud, cybersecurity, mobile, and machine learning.
        </p>
      </div>

      {/* Filter */}
      <div style={{
        display: "flex", flexWrap: "wrap", gap: "8px",
        paddingBottom: "32px", borderBottom: "1px solid var(--border)",
        marginBottom: "52px",
      }}>
        {allTags.map(tag => {
          const on = tag === active;
          const c = tagColor[tag] ?? "var(--accent)";
          return (
            <button key={tag} onClick={() => setActive(tag)} style={{
              fontSize: "12px", fontWeight: on ? 500 : 400,
              padding: "6px 16px", borderRadius: "3px",
              cursor: "pointer", border: "1px solid",
              borderColor: on ? c : "var(--border)",
              backgroundColor: on ? `color-mix(in srgb, ${c} 12%, transparent)` : "transparent",
              color: on ? c : "var(--text-3)",
              letterSpacing: "0.15px",
              transition: "all 0.15s",
            }}>
              {tag}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(2, 1fr)",
        gap: "16px",
      }} className="work-grid">
        {cards.map(({ project: p, variant, delay, shape }) => {
          if (variant === "featured") {
            return <FeaturedCard key={p.id} project={p} />;
          }
          if (variant === "wide") {
            return <WideCard key={p.id} project={p} delay={delay} />;
          }
          if (variant === "compact") {
            return <CompactCard key={p.id} project={p} delay={delay} shape={shape} />;
          }
          return <TallCard key={p.id} project={p} delay={delay} />;
        })}
      </div>

      {/* Count */}
      <p style={{
        marginTop: "36px", fontSize: "11px",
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
