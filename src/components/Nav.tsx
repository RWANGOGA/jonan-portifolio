"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { meta } from "@/lib/data";

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/>
    </svg>
  );
}

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/book", label: "Book" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      backgroundColor: scrolled ? "rgba(250,248,245,0.80)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: `1px solid ${scrolled ? "var(--border)" : "transparent"}`,
      transition: "background-color 0.4s, border-color 0.4s",
    }}>
      <div style={{
        maxWidth: "1120px", margin: "0 auto", padding: "0 32px",
        height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>

        {/* Wordmark */}
        <Link href="/" style={{ fontWeight: 500, fontSize: "15px", letterSpacing: "-0.2px", color: "var(--text)" }}>
          {meta.name.split(" ")[0]}{" "}
          <span style={{ color: "var(--text-2)" }}>{meta.name.split(" ")[1]}</span>
        </Link>

        {/* Desktop nav */}
        <nav style={{ display: "flex", alignItems: "center", gap: "2px" }} className="desk-nav">
          {links.map(l => {
            const active = pathname === l.href;
            return (
              <Link key={l.href} href={l.href} aria-current={active ? "page" : undefined} style={{
                fontSize: "13px", fontWeight: 400,
                color: active ? "var(--text)" : "var(--text-2)",
                padding: "7px 14px", borderRadius: "6px",
                backgroundColor: "transparent",
                transition: "color 0.2s",
                letterSpacing: "0.1px",
              }}
              onMouseEnter={e => { e.currentTarget.style.color = "var(--text)"; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.color = "var(--text-2)"; }}
              >
                {l.label}
              </Link>
            );
          })}
          <a href={meta.github} target="_blank" rel="noopener noreferrer" style={{
            display: "flex", alignItems: "center", padding: "7px 10px", borderRadius: "6px",
            color: "var(--text-2)", transition: "color 0.2s",
          }}
          onMouseEnter={e => e.currentTarget.style.color = "var(--text)"}
          onMouseLeave={e => e.currentTarget.style.color = "var(--text-2)"}
          aria-label="GitHub">
            <GitHubIcon />
          </a>
          <Link href="/contact" style={{
            marginLeft: "8px", fontSize: "13px", fontWeight: 500,
            color: "var(--text)", padding: "7px 18px", borderRadius: "6px",
            border: "1px solid var(--border-mid)",
            backgroundColor: "var(--bg-card)",
            transition: "border-color 0.2s",
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = "var(--accent)"}
          onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border-mid)"}
          >
            Get in touch
          </Link>
        </nav>

        {/* Mobile burger */}
        <button onClick={() => setOpen(o => !o)} className="burger"
          style={{ background: "none", border: "none", cursor: "pointer", padding: "6px", color: "var(--text-2)", display: "none" }}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            {open
              ? (<><line x1="4" y1="4" x2="16" y2="16"/><line x1="16" y1="4" x2="4" y2="16"/></>)
              : (<><line x1="2" y1="5" x2="18" y2="5"/><line x1="2" y1="10" x2="18" y2="10"/><line x1="2" y1="15" x2="18" y2="15"/></>)
            }
          </svg>
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div id="mobile-menu" style={{
          backgroundColor: "var(--bg-card)", borderTop: "1px solid var(--border)",
          padding: "12px 24px 20px", display: "flex", flexDirection: "column", gap: "2px",
        }}>
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              aria-current={pathname === l.href ? "page" : undefined} style={{
              fontSize: "15px", fontWeight: 400, padding: "11px 8px",
              color: pathname === l.href ? "var(--text)" : "var(--text-2)",
              borderBottom: "1px solid var(--border)",
            }}>{l.label}</Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} style={{
            marginTop: "12px", fontSize: "14px", fontWeight: 500, textAlign: "center",
            color: "var(--text)", padding: "12px", borderRadius: "6px",
            border: "1px solid var(--border-mid)", backgroundColor: "var(--bg-card)",
          }}>Get in touch</Link>
        </div>
      )}

      <style>{`
        @media (max-width: 680px) {
          .desk-nav { display: none !important; }
          .burger   { display: block !important; }
        }
      `}</style>
    </header>
  );
}
