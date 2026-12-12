import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { requireClient } from "@/lib/auth";
import { listBookingsForUser, type Booking } from "@/lib/bookings";
import { logoutAction } from "@/app/(auth)/actions";
import { formatDateTime } from "@/lib/format";

export const metadata: Metadata = {
  title: "Your account",
  robots: { index: false, follow: false },
};

export const instant = false;

const STATUS_LABEL: Record<Booking["status"], string> = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

export default async function PortalPage() {
  const user = await requireClient();
  if (user.role !== "CLIENT") redirect("/admin");

  const bookings = await listBookingsForUser(user.id);
  const confirmed = bookings.filter((booking) => booking.status === "CONFIRMED").length;
  const pending = bookings.filter((booking) => booking.status === "PENDING").length;

  const upcoming = bookings
    .filter((booking) => booking.preferredAt && booking.status === "CONFIRMED")
    .sort(
      (a, b) =>
        new Date(a.preferredAt as string).getTime() - new Date(b.preferredAt as string).getTime()
    )[0];

  return (
    <div className="portal-shell">
      <header className="portal-topbar">
        <Link href="/" className="portal-brand">
          <span className="auth-brand-mark" aria-hidden>
            JA
          </span>
          <span className="auth-brand-text">
            <strong>Akandwanaho Jonan</strong>
            <span>Client portal</span>
          </span>
        </Link>

        <form action={logoutAction}>
          <button type="submit" className="dash-signout">
            Sign out
          </button>
        </form>
      </header>

      <main id="main" className="portal-content">
        <div className="dash-page-head">
          <div>
            <p className="dash-eyebrow">Your account</p>
            <h1 className="dash-h1">Hello, {user.name.split(" ")[0]}.</h1>
            <p className="dash-sub">{user.email}</p>
          </div>

          <div className="dash-actions">
            <Link href="/book" className="dash-btn-dark">
              Request a session
            </Link>
          </div>
        </div>

        <div className="dash-stats portal-stats">
          <div className="dash-stat">
            <p className="dash-stat-value">{bookings.length}</p>
            <p className="dash-stat-label">Requests</p>
            <p className="dash-stat-hint">All time</p>
          </div>
          <div className="dash-stat">
            <p className="dash-stat-value">{confirmed}</p>
            <p className="dash-stat-label">Confirmed</p>
            <p className="dash-stat-hint">Scheduled sessions</p>
          </div>
          <div className="dash-stat">
            <p className="dash-stat-value">{pending}</p>
            <p className="dash-stat-label">Pending</p>
            <p className="dash-stat-hint">Awaiting confirmation</p>
          </div>
        </div>

        {upcoming ? (
          <section className="dash-panel" style={{ marginBottom: 14 }}>
            <div className="dash-panel-head">
              <h2 className="dash-panel-title">Next session</h2>
              <span className="dash-status" data-status="CONFIRMED">
                Confirmed
              </span>
            </div>
            <div className="dash-panel-pad">
              <p style={{ fontSize: "16px", fontWeight: 650, letterSpacing: "-0.3px" }}>
                {upcoming.service}
              </p>
              <p style={{ fontSize: "12.5px", color: "var(--text-2)", marginTop: "4px" }}>
                {formatDateTime(upcoming.preferredAt)}
              </p>
            </div>
          </section>
        ) : null}

        <section className="dash-panel">
          <div className="dash-panel-head">
            <h2 className="dash-panel-title">Your bookings</h2>
            <Link href="/book" className="dash-panel-link">
              New request
            </Link>
          </div>

          <div className="dash-panel-body">
            {bookings.length === 0 ? (
              <div className="dash-empty" style={{ margin: "8px" }}>
                <span className="dash-empty-icon" aria-hidden>
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2.5" y="4" width="15" height="13.5" rx="2" />
                    <path d="M6.5 2v4M13.5 2v4M2.5 8.5h15" />
                  </svg>
                </span>
                <strong>No bookings yet</strong>
                <span>Request a session and track its status here.</span>
                <Link href="/book" className="admin-btn" style={{ marginTop: 6 }}>
                  Request a session
                </Link>
              </div>
            ) : (
              <ul className="dash-list">
                {bookings.map((booking) => (
                  <li key={booking.id} className="dash-item" style={{ alignItems: "flex-start" }}>
                    <span className="dash-item-main">
                      <span className="dash-item-title">{booking.service}</span>
                      <span className="dash-item-meta">
                        {formatDateTime(booking.preferredAt)}
                      </span>
                      {booking.notes && (
                        <span
                          style={{
                            fontSize: "12px",
                            color: "var(--text-2)",
                            lineHeight: 1.65,
                            marginTop: "4px",
                          }}
                        >
                          {booking.notes}
                        </span>
                      )}
                    </span>

                    <span className="dash-status" data-status={booking.status}>
                      {STATUS_LABEL[booking.status]}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <p
          style={{
            fontSize: "12px",
            color: "var(--text-3)",
            lineHeight: 1.7,
            marginTop: "22px",
          }}
        >
          Need to change a session? Reply to the confirmation email or{" "}
          <Link href="/contact" style={{ color: "var(--text)", textDecoration: "underline" }}>
            send a message
          </Link>
          .
        </p>
      </main>
    </div>
  );
}
