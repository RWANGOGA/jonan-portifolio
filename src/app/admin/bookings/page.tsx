import type { Metadata } from "next";
import { requireStaff } from "@/lib/auth";
import { BOOKING_STATUSES, listBookings, type Booking } from "@/lib/bookings";
import { updateBookingStatusAction } from "../actions";

export const metadata: Metadata = {
  title: "Bookings",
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

export default async function BookingsPage({
  searchParams,
}: {
  searchParams: Promise<{ updated?: string }>;
}) {
  await requireStaff();
  const { updated } = await searchParams;
  const bookings = await listBookings();
  const pending = bookings.filter((booking) => booking.status === "PENDING").length;

  return (
    <div>
      <h1 className="admin-title">Bookings</h1>
      <p className="admin-subtitle">
        Appointment requests from the site. {pending} awaiting your reply.
      </p>

      {updated && <p className="admin-notice">Booking updated.</p>}

      {bookings.length === 0 ? (
        <p className="admin-empty">No booking requests yet.</p>
      ) : (
        <ul style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {bookings.map((booking) => (
            <li key={booking.id} className="admin-card">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  flexWrap: "wrap",
                  marginBottom: "10px",
                }}
              >
                <span style={{ fontSize: "14px", fontWeight: 600 }}>{booking.name}</span>
                <span className="admin-tag">{booking.service}</span>
                <span className={STATUS_STYLE[booking.status]}>{booking.status}</span>
                <span
                  style={{
                    fontSize: "12px",
                    color: "var(--text-3)",
                    marginLeft: "auto",
                  }}
                >
                  {formatWhen(booking.preferredAt)}
                </span>
              </div>

              <p style={{ fontSize: "12px", color: "var(--text-2)", marginBottom: "6px" }}>
                <a href={`mailto:${booking.email}`} style={{ color: "var(--text)", textDecoration: "underline" }}>
                  {booking.email}
                </a>
              </p>

              {booking.notes && (
                <p
                  style={{
                    fontSize: "13px",
                    color: "var(--text-2)",
                    lineHeight: 1.7,
                    marginBottom: "12px",
                  }}
                >
                  {booking.notes}
                </p>
              )}

              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "10px" }}>
                {BOOKING_STATUSES.filter((status) => status !== booking.status).map(
                  (status) => (
                    <form key={status} action={updateBookingStatusAction}>
                      <input type="hidden" name="id" value={booking.id} />
                      <input type="hidden" name="status" value={status} />
                      <button
                        type="submit"
                        className={status === "CANCELLED" ? "admin-btn-danger" : "admin-btn-ghost"}
                        style={{ fontSize: "11px", padding: "6px 10px" }}
                      >
                        {status === "CONFIRMED" && "Confirm"}
                        {status === "COMPLETED" && "Mark done"}
                        {status === "CANCELLED" && "Cancel"}
                        {status === "PENDING" && "Reopen"}
                      </button>
                    </form>
                  )
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
