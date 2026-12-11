import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { logoutAction } from "@/app/(auth)/actions";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireStaff();

  const links = [
    { href: "/admin", label: "Overview" },
    { href: "/admin/work", label: "Work" },
    { href: "/admin/bookings", label: "Bookings" },
    ...(user.role === "ADMIN" ? [{ href: "/admin/team", label: "Team" }] : []),
  ];

  return (
    <div
      className="admin-shell"
      style={{
        maxWidth: "1120px",
        margin: "0 auto",
        padding: "100px 24px 90px",
        display: "grid",
        gridTemplateColumns: "200px 1fr",
        gap: "44px",
        alignItems: "start",
        position: "relative",
        zIndex: 1,
      }}
    >
      <aside style={{ position: "sticky", top: "96px" }}>
        <p className="admin-eyebrow">Dashboard</p>

        <nav style={{ display: "flex", flexDirection: "column", gap: "2px", marginBottom: "28px" }}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="admin-nav-link">
              {link.label}
            </Link>
          ))}
        </nav>

        <div style={{ borderTop: "1px solid var(--border)", paddingTop: "16px" }}>
          <p style={{ fontSize: "12px", fontWeight: 600, color: "var(--text)" }}>{user.name}</p>
          <p style={{ fontSize: "11px", color: "var(--text-3)", marginBottom: "12px" }}>
            {user.role === "ADMIN" ? "Owner" : "Staff"}
          </p>
          <form action={logoutAction}>
            <button type="submit" className="admin-link-button">
              Sign out
            </button>
          </form>
        </div>
      </aside>

      <div style={{ minWidth: 0 }}>{children}</div>

      <style>{`
        @media (max-width: 860px) {
          .admin-shell { grid-template-columns: 1fr !important; gap: 28px !important; }
          .admin-shell aside { position: static !important; }
        }
      `}</style>
    </div>
  );
}
