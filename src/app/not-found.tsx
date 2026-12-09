import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{
      maxWidth: "1120px", margin: "0 auto", padding: "120px 32px 140px",
      display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "20px",
    }}>
      <p style={{
        fontSize: "11px", fontWeight: 700, letterSpacing: "1.2px",
        color: "var(--text-3)", textTransform: "uppercase",
      }}>
        404
      </p>
      <h1 style={{
        fontSize: "clamp(32px, 6vw, 64px)", fontWeight: 700,
        letterSpacing: "-1.6px", lineHeight: 1.05, color: "var(--text)",
      }}>
        Page not found
      </h1>
      <p style={{
        fontSize: "15px", color: "var(--text-2)", lineHeight: 1.8,
        maxWidth: "460px", marginBottom: "12px",
      }}>
        The page you are looking for doesn&apos;t exist or has moved. Head back to
        the homepage or explore the work.
      </p>
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        <Link href="/" style={{
          fontSize: "13px", fontWeight: 600, color: "var(--bg)",
          backgroundColor: "var(--text)", padding: "12px 24px", borderRadius: "6px",
        }}>
          Back home
        </Link>
        <Link href="/work" style={{
          fontSize: "13px", fontWeight: 500, color: "var(--text)",
          backgroundColor: "var(--bg-card)", border: "1px solid var(--border-mid)",
          padding: "12px 24px", borderRadius: "6px",
        }}>
          View work
        </Link>
      </div>
    </div>
  );
}
