"use client";

import { useEffect, useRef, useState } from "react";
import { meta, education, disciplines, skills } from "@/lib/data";

/* ─────────────────────────────────
   useReveal — IntersectionObserver
───────────────────────────────── */
function useReveal(threshold = 0.12) {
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

/* ─────────────────────────────────
   ReadPara — fades dim → bright
───────────────────────────────── */
function ReadPara({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, visible } = useReveal(0.1);
  return (
    <p ref={ref} style={{
      fontSize: "15px", fontWeight: 500, lineHeight: 1.9, marginBottom: 0,
      color: visible ? "var(--text)" : "var(--text-3)",
      transition: `color 0.7s ease ${delay}ms`,
    }}>
      {children}
    </p>
  );
}

/* ─────────────────────────────────
   Reveal wrapper — fade + slide
───────────────────────────────── */
function Reveal({ children, delay = 0, style = {} }: {
  children: React.ReactNode; delay?: number; style?: React.CSSProperties;
}) {
  const { ref, visible } = useReveal(0.1);
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(18px)",
      transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      ...style,
    }}>
      {children}
    </div>
  );
}

/* ─────────────────────────────────
   SectionLabel
───────────────────────────────── */
function SectionLabel({ label, aside }: { label: string; aside?: string }) {
  const { ref, visible } = useReveal(0.1);
  return (
    <div ref={ref} style={{
      display: "flex", alignItems: "baseline", justifyContent: "space-between",
      borderBottom: "1px solid var(--border)", paddingBottom: "16px", marginBottom: "32px",
      opacity: visible ? 1 : 0, transition: "opacity 0.5s ease",
    }}>
      <p style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "1.2px", color: "var(--text-3)", textTransform: "uppercase" }}>
        {label}
      </p>
      {aside && <p style={{ fontSize: "12px", color: "var(--text-3)" }}>{aside}</p>}
    </div>
  );
}

/* ─────────────────────────────────
   Mouse-tracking light orb
───────────────────────────────── */
function LightOrb({ x, y }: { x: number; y: number }) {
  return (
    <div style={{
      position: "absolute", pointerEvents: "none",
      width: "220px", height: "220px", borderRadius: "50%",
      background: "radial-gradient(circle, rgba(111,169,155,0.07) 0%, transparent 68%)",
      left: x - 110, top: y - 110,
      transition: "left 0.04s linear, top 0.04s linear",
    }} />
  );
}

/* ─────────────────────────────────
   Discipline card
───────────────────────────────── */
type Shape = "sq" | "tr" | "tl" | "br" | "bl" | "pill";
const shapes: Record<Shape, React.CSSProperties> = {
  sq:   { borderRadius: "0" },
  tr:   { borderRadius: "0 32px 0 0" },
  tl:   { borderRadius: "32px 0 0 0" },
  br:   { borderRadius: "0 0 32px 0" },
  bl:   { borderRadius: "0 0 0 32px" },
  pill: { borderRadius: "0 32px 0 32px" },
};
const shapeSeq: Shape[] = ["tl", "sq", "tr", "br", "pill", "bl"];

function DisciplineCard({ title, description, index, delay }: {
  title: string; description: string; index: number; delay: number;
}) {
  const { ref: revealRef, visible } = useReveal(0.1);
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = cardRef.current?.getBoundingClientRect();
    if (r) setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
  }

  return (
    <div ref={revealRef} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(22px)",
      transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
    }}>
      <div ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseMove={onMove}
        style={{
          position: "relative", overflow: "hidden",
          backgroundColor: hovered ? "var(--bg-input)" : "var(--bg-card)",
          border: `1px solid ${hovered ? "var(--border-mid)" : "var(--border)"}`,
          padding: "32px 28px 28px",
          minHeight: "210px",
          display: "flex", flexDirection: "column", gap: "14px",
          transition: "background-color 0.25s, border-color 0.25s",
          cursor: "default",
          ...shapes[shapeSeq[index % shapeSeq.length]],
        }}
      >
        {hovered && <LightOrb x={pos.x} y={pos.y} />}
        <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1px", color: "var(--accent)", textTransform: "uppercase" }}>
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 style={{
          fontSize: "15px", fontWeight: 500, letterSpacing: "-0.3px", lineHeight: 1.3,
          color: hovered ? "var(--text)" : "var(--text-2)", transition: "color 0.25s",
        }}>
          {title}
        </h3>
        <p style={{
          fontSize: "13px", lineHeight: 1.78, flex: 1,
          color: hovered ? "var(--text-2)" : "var(--text-3)", transition: "color 0.3s",
        }}>
          {description}
        </p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────
   Skill card — advanced design

   Each card has:
   • a unique asymmetric shape
   • mouse-tracking light orb
   • scroll-triggered fill bar per item
   • items reveal dim→bright individually
     when the card itself is hovered
───────────────────────────────── */

// Distinct accent tones per category — desaturated, matching the palette
const skillAccents: Record<string, string> = {
  "Languages":               "hsl(190 16% 52%)",
  "Frontend & Mobile":       "hsl(103 16% 46%)",
  "Backend & Infrastructure":"hsl(171 22% 46%)",
  "Cloud & DevOps":          "hsl(43 26% 46%)",
  "Cybersecurity":           "hsl(330 14% 54%)",
  "Machine Learning":        "hsl(262 12% 56%)",
};

// A wider set of shapes so 6 cards all look different
const skillShapes: React.CSSProperties[] = [
  { borderRadius: "0 0 40px 0" },           // bottom-right curve
  { borderRadius: "40px 0 0 0" },           // top-left curve
  { borderRadius: "0 40px 40px 0" },        // right pill
  { borderRadius: "0" },                     // square
  { borderRadius: "40px 0 0 40px" },        // left pill
  { borderRadius: "0 0 0 40px" },           // bottom-left curve
];

function FillBar({ visible, delay }: { visible: boolean; delay: number }) {
  return (
    <div style={{ height: "1px", backgroundColor: "var(--border)", marginBottom: "20px", overflow: "hidden", borderRadius: "1px" }}>
      <div style={{
        height: "100%",
        backgroundColor: "var(--border-mid)",
        width: visible ? "100%" : "0%",
        transition: `width 0.8s ease ${delay}ms`,
      }} />
    </div>
  );
}

function SkillItem({ name, hovered, itemDelay }: { name: string; hovered: boolean; itemDelay: number }) {
  const { ref, visible } = useReveal(0.05);
  return (
    <div ref={ref} style={{
      display: "flex", alignItems: "center", gap: "10px",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateX(0)" : "translateX(-8px)",
      transition: `opacity 0.4s ease ${itemDelay}ms, transform 0.4s ease ${itemDelay}ms`,
    }}>
      <span style={{
        width: "4px", height: "4px", borderRadius: "50%", flexShrink: 0, display: "inline-block",
        backgroundColor: hovered ? "var(--accent)" : "var(--text-3)",
        transition: "background-color 0.3s",
      }} />
      <span style={{
        fontSize: "13px",
        color: hovered ? "var(--text)" : "var(--text-2)",
        transition: "color 0.3s",
      }}>
        {name}
      </span>
    </div>
  );
}

function SkillCard({ group, index, delay }: {
  group: { category: string; items: string[] }; index: number; delay: number;
}) {
  const { ref: revealRef, visible } = useReveal(0.1);
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const accent = skillAccents[group.category] ?? "var(--accent)";
  const shape = skillShapes[index % skillShapes.length];

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = cardRef.current?.getBoundingClientRect();
    if (r) setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
  }

  return (
    <div ref={revealRef} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(22px)",
      transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
    }}>
      <div ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseMove={onMove}
        style={{
          position: "relative", overflow: "hidden",
          backgroundColor: hovered ? "var(--bg-input)" : "var(--bg-card)",
          border: `1px solid ${hovered ? "var(--border-mid)" : "var(--border)"}`,
          padding: "28px 26px 26px",
          display: "flex", flexDirection: "column",
          transition: "background-color 0.25s, border-color 0.25s",
          cursor: "default",
          ...shape,
        }}
      >
        {hovered && <LightOrb x={pos.x} y={pos.y} />}

        {/* Category label */}
        <p style={{
          fontSize: "10px", fontWeight: 700, letterSpacing: "1px",
          color: accent, textTransform: "uppercase", marginBottom: "16px",
          transition: "opacity 0.25s",
          opacity: hovered ? 1 : 0.65,
        }}>
          {group.category}
        </p>

        {/* Animated fill bar */}
        <FillBar visible={visible} delay={delay + 100} />

        {/* Skill items */}
        <div style={{ display: "flex", flexDirection: "column", gap: "11px" }}>
          {group.items.map((skill, si) => (
            <SkillItem key={skill} name={skill} hovered={hovered} itemDelay={si * 40} />
          ))}
        </div>

        {/* Item count — bottom right */}
        <p style={{
          alignSelf: "flex-end", marginTop: "20px",
          fontSize: "10px", letterSpacing: "0.5px",
          color: hovered ? "var(--text-3)" : "var(--text-3)",
          opacity: hovered ? 1 : 0.4,
          transition: "opacity 0.3s",
        }}>
          {group.items.length} skills
        </p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────
   Main page component
───────────────────────────────── */
export default function AboutClient() {
  return (
    <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "72px 32px 100px" }}>

      {/* Page label */}
      <Reveal>
        <p style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "1.2px", color: "var(--text-3)", textTransform: "uppercase", marginBottom: "56px" }}>
          About
        </p>
      </Reveal>

      {/* ══ INTRO ══ */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2px", backgroundColor: "var(--border)", marginBottom: "2px" }} className="intro-grid">
        <Reveal style={{ backgroundColor: "var(--bg-card)", padding: "52px 44px", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: "340px" }}>
          <div>
            <h1 style={{ fontSize: "clamp(32px, 4.5vw, 52px)", fontWeight: 700, letterSpacing: "-1.4px", lineHeight: 1.08, color: "var(--text)" }}>
              Software<br />engineer.
            </h1>
            <p style={{ fontSize: "clamp(32px, 4.5vw, 52px)", fontWeight: 700, letterSpacing: "-1.4px", lineHeight: 1.08, color: "var(--text-2)" }}>
              Builder.<br />Researcher.
            </p>
          </div>
          <div style={{ marginTop: "40px", display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "var(--avail)", backgroundColor: "var(--avail-dim)", border: "1px solid var(--avail-line)", borderRadius: "3px", padding: "6px 12px", alignSelf: "flex-start" }}>
            <span style={{ width: "5px", height: "5px", borderRadius: "50%", backgroundColor: "var(--avail)", display: "inline-block" }} />
            {meta.status}
          </div>
        </Reveal>
        <div style={{ backgroundColor: "var(--bg)", padding: "52px 44px", display: "flex", flexDirection: "column", gap: "24px" }}>
          {meta.about.map((para, i) => (
            <ReadPara key={i} delay={i * 80}>{para}</ReadPara>
          ))}
        </div>
      </div>

      {/* ══ FACTS ══ */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "2px", backgroundColor: "var(--border)", marginBottom: "88px" }} className="facts-grid">
        {[
          { label: "Location",     value: meta.location, href: null },
          { label: "Current role", value: meta.now,      href: null },
          { label: "GitHub",       value: "github.com/RWANGOGA", href: meta.github },
          { label: "Hugging Face", value: "huggingface.co/Akandwanaho", href: meta.huggingface },
        ].map((f, i) => (
          <Reveal key={f.label} delay={i * 60} style={{ backgroundColor: "var(--bg-card)", padding: "24px 28px" }}>
            <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1px", color: "var(--text-3)", textTransform: "uppercase", marginBottom: "8px" }}>{f.label}</p>
            {f.href
              ? <a href={f.href} target="_blank" rel="noopener noreferrer" className="fact-link">{f.value}</a>
              : <p style={{ fontSize: "13px", color: "var(--text-2)", lineHeight: 1.5 }}>{f.value}</p>
            }
          </Reveal>
        ))}
      </div>

      {/* ══ DISCIPLINES ══ */}
      <SectionLabel label="Disciplines" aside={`${disciplines.length} areas`} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "88px" }} className="disc-grid">
        {disciplines.map((d, i) => (
          <DisciplineCard key={d.title} title={d.title} description={d.description} index={i} delay={i * 60} />
        ))}
      </div>

      {/* ══ EDUCATION ══ */}
      <SectionLabel label="Education" />
      <div style={{ display: "flex", flexDirection: "column", gap: "2px", marginBottom: "88px" }}>
        {education.map((e, i) => (
          <Reveal key={e.level} delay={i * 80}>
            <div style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: "2px", backgroundColor: "var(--border)" }} className="edu-row">
              <div style={{ backgroundColor: "var(--bg-card)", padding: "28px 24px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.8px", color: "var(--text-3)", textTransform: "uppercase" }}>{e.level}</p>
                {e.period && <p style={{ fontSize: "12px", color: "var(--text-3)", marginTop: "16px" }}>{e.period}</p>}
              </div>
              <div style={{ backgroundColor: i === education.length - 1 ? "var(--bg-card)" : "var(--bg)", padding: "28px 32px" }}>
                <p style={{ fontSize: "15px", fontWeight: 500, color: "var(--text)", letterSpacing: "-0.2px", marginBottom: "6px" }}>{e.institution}</p>
                <p style={{ fontSize: "13px", color: "var(--text-2)" }}>{e.credential}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* ══ SKILLS ══ */}
      <SectionLabel label="Skills & tools" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }} className="skills-grid">
        {skills.map((group, gi) => (
          <SkillCard key={group.category} group={group} index={gi} delay={gi * 60} />
        ))}
      </div>

      <style>{`
        .fact-link {
          font-size: 13px; color: var(--text-2); text-decoration: none;
          transition: color 0.2s; line-height: 1.5; display: block;
        }
        .fact-link:hover { color: var(--text); }

        @media (max-width: 860px) {
          .intro-grid  { grid-template-columns: 1fr !important; }
          .disc-grid   { grid-template-columns: 1fr 1fr !important; }
          .skills-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .facts-grid  { grid-template-columns: 1fr !important; }
          .disc-grid   { grid-template-columns: 1fr !important; }
          .skills-grid { grid-template-columns: 1fr !important; }
          .edu-row     { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
