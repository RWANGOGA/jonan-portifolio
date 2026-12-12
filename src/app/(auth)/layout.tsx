import Link from "next/link";
import { meta } from "@/lib/data";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="auth-shell">
      <Link href="/" className="auth-brand" aria-label={`${meta.name} — back to the website`}>
        <span className="auth-brand-mark" aria-hidden>
          JA
        </span>
        <span className="auth-brand-text">
          <strong>{meta.name}</strong>
          <span>Studio access</span>
        </span>
      </Link>

      <main id="main" className="auth-body">
        {children}
      </main>

      <p className="auth-foot">
        <Link href="/">← Back to the website</Link>
      </p>
    </div>
  );
}
