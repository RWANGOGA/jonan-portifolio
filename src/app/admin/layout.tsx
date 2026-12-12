import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { countPendingBookings } from "@/lib/bookings";
import { logoutAction } from "@/app/(auth)/actions";
import AdminNav, { type AdminNavItem } from "@/components/admin/AdminNav";

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "JA";
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireStaff();
  const pending = await countPendingBookings().catch(() => 0);

  const links: AdminNavItem[] = [
    { href: "/admin", label: "Overview", icon: "overview" },
    { href: "/admin/work", label: "Work", icon: "work" },
    { href: "/admin/bookings", label: "Bookings", icon: "bookings", badge: pending },
    ...(user.role === "ADMIN"
      ? [{ href: "/admin/team", label: "Team", icon: "team" as const }]
      : []),
  ];

  const roleLabel = user.role === "ADMIN" ? "Owner" : "Staff";

  return (
    <div className="dash-shell">
      <aside className="dash-rail">
        <div className="dash-rail-head">
          <Link href="/admin" className="dash-brand" aria-label="Studio dashboard">
            <span className="dash-brand-mark" aria-hidden>
              JA
            </span>
            <span className="dash-brand-text">
              <strong>Studio</strong>
              <span>{user.name}</span>
            </span>
          </Link>

          <form action={logoutAction} className="dash-mobile-signout">
            <button type="submit">Sign out</button>
          </form>
        </div>

        <AdminNav items={links} />

        <div className="dash-rail-foot">
          <div className="dash-user">
            <span className="dash-avatar" aria-hidden>
              {initials(user.name)}
            </span>
            <span className="dash-user-text">
              <strong>{user.name}</strong>
              <span>{roleLabel}</span>
            </span>
          </div>

          <div className="dash-rail-actions">
            <form action={logoutAction}>
              <button type="submit" className="dash-signout">
                Sign out
              </button>
            </form>
            <Link href="/" className="dash-view-site" target="_blank">
              View site <span aria-hidden>↗</span>
            </Link>
          </div>
        </div>
      </aside>

      <div className="dash-main">
        <header className="dash-topbar">
          <div className="dash-topbar-left">
            <span
              className={`dash-status-dot${pending > 0 ? " is-pending" : ""}`}
              aria-hidden
            />
            <span className="dash-topbar-kicker">Studio console</span>
            <span className="dash-topbar-sep" aria-hidden />
            {pending > 0 ? (
              <Link href="/admin/bookings?status=PENDING" className="dash-topbar-note is-link">
                {pending} booking{pending === 1 ? "" : "s"} awaiting reply
              </Link>
            ) : (
              <span className="dash-topbar-note">You&apos;re all caught up</span>
            )}
          </div>

          <div className="dash-topbar-actions">
            <Link href="/work" target="_blank" className="dash-btn-soft">
              Public site <span aria-hidden>↗</span>
            </Link>
            <Link href="/admin/work/new" className="dash-btn-dark">
              New project
            </Link>
          </div>
        </header>

        <main id="main" className="dash-content">
          {children}
        </main>
      </div>
    </div>
  );
}
