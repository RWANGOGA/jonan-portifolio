import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { requireClient } from "@/lib/auth";
import { listBookingsForUser, type Booking } from "@/lib/bookings";
import { logoutAction } from "@/app/(auth)/actions";

export const metadata: Metadata = {
  title: "Your account",
  robots: { index: false, follow: false },
};

export const instant = false;

function formatWhen(value: string | null): string {
  if (!value) return "No time given";
  return new Date(value).toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  });
}

const STATUS_STYLE: Record<Booking["status"], string> = {
  PENDING: "admin-pill-off",
  CONFIRMED: "admin-pill-on",
  COMPLETED: "admin-pill-on",
  CANCELLED: "admin-pill-off",
};

export default async function PortalPage() {
  const user = await requireClient();
  if (user.role !== "CLIENT") redirect("/admin");

  const bookings = await listBookingsForUser(user.id);

  return (
    <div
      style={{
        maxWidth: "720px",
        margin: "0 auto",
        padding: "112px 24px 80px",
        position: "relative",
        zIndex: 1,
      }}
    >
      <p className="admin-eyebrow">Client portal</p>
      <h1 className="admin-title">{user.name}</h1>
      <p className="admin-subtitle">{user.email}</p>

      <div className="admin-panel" style={{ marginBottom: "28px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
            marginBottom: "14px",
          }}
        >
          <h2 className="admin-section-title" style={{ margin: 0 }}>Your bookings</h2>
          <Link href="/book" className="admin-btn" style={{ marginLeft: "auto", fontSize: "12px" }}>
            Request a session
          </Link>
        </div>

        {bookings.length === 0 ? (
          <p style={{ fontSize: "13px", color: "var(--text-2)", lineHeight: 1.8 }}>
            No bookings yet. Request one and it will show here with its status.
          </p>
        ) : (
          <ul style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {bookings.map((booking) => (
              <li
                key={booking.id}
                style={{
                  border: "1px solid var(--border)",
                  borderRadius: "10px",
                  padding: "14px 16px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "13px", fontWeight: 600 }}>{booking.service}</span>
                  <span className={STATUS_STYLE[booking.status]}>{booking.status}</span>
                  <span style={{ fontSize: "12px", color: "var(--text-3)", marginLeft: "auto" }}>
                    {formatWhen(booking.preferredAt)}
                  </span>
                </div>
                {booking.notes && (
                  <p style={{ fontSize: "12px", color: "var(--text-2)", lineHeight: 1.7, marginTop: "8px" }}>
                    {booking.notes}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="admin-panel">
        <h2 className="admin-section-title" style={{ marginTop: 0 }}>Your projects</h2>
        <p style={{ fontSize: "13px", color: "var(--text-2)", lineHeight: 1.8 }}>
          Project progress for confirmed engagements will appear here as work is
          tracked against your account.
        </p>
      </div>

      <form action={logoutAction} style={{ marginTop: "24px" }}>
        <button type="submit" className="admin-btn-ghost">
          Sign out
        </button>
      </form>
    </div>
  );
}
