"use client";

import { useState } from "react";
import { meta } from "@/lib/data";

type Status = "idle" | "loading" | "success" | "error" | "mailto";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

function buildMailto(form: { name: string; email: string; message: string }) {
  const subject = encodeURIComponent(
    form.name.trim() ? `Portfolio enquiry from ${form.name.trim()}` : "Portfolio enquiry"
  );
  const body = encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
  );
  return `mailto:${meta.email}?subject=${subject}&body=${body}`;
}

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const mailtoHref = buildMailto(form);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (form.message.trim().length < 10) {
      setStatus("error");
      setErrorMsg("Message must be at least 10 characters.");
      return;
    }

    const endpoint = FORMSPREE_ID
      ? `https://formspree.io/f/${FORMSPREE_ID}`
      : null;

    // No Formspree form configured — hand off to the visitor's email app.
    if (!endpoint) {
      window.location.href = mailtoHref;
      setStatus("mailto");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _replyto: form.email,
          _subject: `Portfolio enquiry from ${form.name.trim() || "a visitor"}`,
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
      if (!res.ok || data?.ok === false) {
        throw new Error("Formspree rejected the message.");
      }
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
      setErrorMsg("Could not send right now.");
    }
  }

  return (
    <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "72px 32px 80px" }}>

      <p style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "1px", color: "var(--text-3)", textTransform: "uppercase", marginBottom: "40px" }}>
        Contact
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 3fr", gap: "80px", alignItems: "start" }} className="contact-grid">

        {/* Left */}
        <div>
          <h1 style={{
            fontSize: "clamp(26px, 4vw, 40px)", fontWeight: 500, letterSpacing: "-0.8px",
            lineHeight: 1.2, color: "var(--text)", marginBottom: "20px",
          }}>
            Let&apos;s work together.
          </h1>
          <p style={{ fontSize: "15px", color: "var(--text-2)", lineHeight: 1.8, marginBottom: "40px" }}>
            Whether you have a product to build, a team to extend, or a problem to think through — reach out directly.
          </p>

          {/* Contact methods */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "40px" }}>
            <ContactRow href={`mailto:${meta.email}`} label="Send an email" />
            <ContactRow href={meta.whatsapp} label="Message on WhatsApp" external />
          </div>

          {/* Details block */}
          <div style={{ border: "1px solid var(--border)" }}>
            <Row label="Location" value={meta.location} border />
            <Row label="Current role" value={meta.now} border />
            <Row label="Status" value={meta.status} border />
            <div style={{ padding: "14px 18px" }}>
              <p style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "0.8px", color: "var(--text-3)", textTransform: "uppercase", marginBottom: "4px" }}>GitHub</p>
              <a href={meta.github} target="_blank" rel="noopener noreferrer" className="fact-link">
                github.com/RWANGOGA
              </a>
            </div>
            <div style={{ padding: "14px 18px", borderTop: "1px solid var(--border)" }}>
              <p style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "0.8px", color: "var(--text-3)", textTransform: "uppercase", marginBottom: "4px" }}>Hugging Face</p>
              <a href={meta.huggingface} target="_blank" rel="noopener noreferrer" className="fact-link">
                huggingface.co/Akandwanaho
              </a>
            </div>
          </div>
        </div>

        {/* Right — form */}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <h2 style={{ fontSize: "15px", fontWeight: 500, color: "var(--text)", marginBottom: "4px" }}>
            Send a message
          </h2>

          <Field label="Name" type="text" value={form.name} autoComplete="name"
            onChange={v => setForm(f => ({ ...f, name: v }))} required />
          <Field label="Email" type="email" value={form.email} autoComplete="email"
            onChange={v => setForm(f => ({ ...f, email: v }))} required />

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <label htmlFor="contact-message" style={{ fontSize: "12px", fontWeight: 500, color: "var(--text-3)", letterSpacing: "0.2px" }}>
              Message
            </label>
            <textarea id="contact-message" name="message" required rows={6} value={form.message}
              autoComplete="off" aria-required="true"
              onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              placeholder="Describe what you&apos;re working on."
              style={{
                backgroundColor: "var(--bg-input)", border: "1px solid var(--border)",
                borderRadius: "6px", padding: "13px 14px", fontSize: "14px", color: "var(--text)",
                outline: "none", resize: "vertical", fontFamily: "inherit", lineHeight: 1.65,
              }}
              onFocus={e => e.currentTarget.style.borderColor = "var(--border-mid)"}
              onBlur={e => e.currentTarget.style.borderColor = "var(--border)"}
            />
          </div>

          <button type="submit" disabled={status === "loading"} aria-busy={status === "loading"} style={{
            fontSize: "13px", fontWeight: 500, color: "var(--text)",
            backgroundColor: "var(--bg-card)", border: "1px solid var(--border-mid)",
            borderRadius: "6px", padding: "13px 24px",
            cursor: status === "loading" ? "not-allowed" : "pointer",
            opacity: status === "loading" ? 0.6 : 1,
            alignSelf: "flex-start",
            transition: "border-color 0.2s, opacity 0.2s",
          }}
          onMouseEnter={e => { if (status !== "loading") e.currentTarget.style.borderColor = "var(--accent)"; }}
          onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border-mid)"}
          >
            {status === "loading" ? "Sending…" : "Send message"}
          </button>

          <p style={{ fontSize: "12px", color: "var(--text-3)" }}>
            Prefer your own inbox?{" "}
            <a href={mailtoHref} className="fact-link">Send it as an email</a>
          </p>

          {status === "success" && (
            <p role="status" style={{ fontSize: "13px", color: "var(--avail)", borderLeft: "2px solid var(--avail)", paddingLeft: "12px" }}>
              Message received. I&apos;ll respond within 24 hours.
            </p>
          )}
          {status === "mailto" && (
            <p role="status" style={{ fontSize: "13px", color: "var(--text-2)", borderLeft: "2px solid var(--border-mid)", paddingLeft: "12px" }}>
              No form service is configured, so your email app should be opening with
              the message ready. If it didn&apos;t,{" "}
              <a href={mailtoHref} className="fact-link">send it directly</a>.
            </p>
          )}
          {status === "error" && (
            <p role="alert" style={{ fontSize: "13px", color: "hsl(0 72% 45%)", borderLeft: "2px solid hsl(0 72% 45%)", paddingLeft: "12px" }}>
              {errorMsg}{" "}
              <a href={mailtoHref} className="fact-link">Email me directly instead</a>.
            </p>
          )}
        </form>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
        .fact-link {
          font-size: 13px; color: var(--text-2);
          text-decoration: none; transition: color 0.2s;
        }
        .fact-link:hover { color: var(--text); }
      `}</style>
    </div>
  );
}

function ContactRow({ href, label, external }: { href: string; label: string; external?: boolean }) {
  const [h, setH] = useState(false);
  return (
    <a href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "14px 16px", borderRadius: "6px",
        border: "1px solid", borderColor: h ? "var(--border-mid)" : "var(--border)",
        backgroundColor: h ? "var(--bg-card)" : "transparent",
        color: h ? "var(--text)" : "var(--text-2)",
        fontSize: "13px", fontWeight: 400,
        transition: "all 0.2s",
      }}>
      {label}
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
    </a>
  );
}

function Row({ label, value, border }: { label: string; value: string; border?: boolean }) {
  return (
    <div style={{ padding: "14px 18px", borderBottom: border ? "1px solid var(--border)" : "none" }}>
      <p style={{ fontSize: "10px", fontWeight: 500, letterSpacing: "0.8px", color: "var(--text-3)", textTransform: "uppercase", marginBottom: "4px" }}>{label}</p>
      <p style={{ fontSize: "13px", color: "var(--text-2)" }}>{value}</p>
    </div>
  );
}

function Field({ label, type, value, onChange, required, autoComplete }: {
  label: string; type: string; value: string;
  onChange: (v: string) => void; required?: boolean; autoComplete?: string;
}) {
  const id = `contact-${label.toLowerCase()}`;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <label htmlFor={id} style={{ fontSize: "12px", fontWeight: 500, color: "var(--text-3)", letterSpacing: "0.2px" }}>{label}</label>
      <input id={id} name={id} type={type} required={required} value={value}
        autoComplete={autoComplete} aria-required={required || undefined}
        onChange={e => onChange(e.target.value)}
        style={{
          backgroundColor: "var(--bg-input)", border: "1px solid var(--border)",
          borderRadius: "6px", padding: "13px 14px", fontSize: "14px", color: "var(--text)",
          outline: "none", fontFamily: "inherit",
        }}
        onFocus={e => e.currentTarget.style.borderColor = "var(--border-mid)"}
        onBlur={e => e.currentTarget.style.borderColor = "var(--border)"}
      />
    </div>
  );
}
