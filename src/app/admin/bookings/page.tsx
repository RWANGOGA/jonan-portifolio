import type { Metadata } from "next";
import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import {
  BOOKING_STATUSES,
  listBookings,
  type Booking,
  type BookingStatus,
} from "@/lib/bookings";
import { updateBookingStatusAction } from "../actions";
import { formatDateTime, formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Bookings",
  robots: { index: false, follow: false },
};

export const instant = false;

type FilterKey = "ALL" | BookingStatus;

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "ALL", label: "All" },
  { key: "PENDING", label: "Pending" },
  { key: "CONFIRMED", label: "Confirmed" },
  { key: "COMPLETED", label: "Completed" },
  { key: "CANCELLED", label: "Cancelled" },
];

const STATUS_LABEL: Record<BookingStatus, string> = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

const ACTION_LABEL: Record<BookingStatus, string> = {
  PENDING: "Reopen",
  CONFIRMED: "Confirm",
  COMPLETED: "Mark done",
  CANCELLED: "Cancel",
};

export default async function BookingsPage({
  searchParams,
}: {
  searchParams: Promise<{ updated?: string; status?: string }>;
}) {
  await requireStaff();

  const [bookings, params] = await Promise.all([listBookings(), searchParams]);
  const { updated } = params;
  const status: FilterKey = FILTERS.some((filter) => filter.key === params.status)
    ? (params.status as FilterKey)
    : "ALL";

  const counts = {
    ALL: bookings.length,
    PENDING: bookings.filter((booking) => booking.status === "PENDING").length,
    CONFIRMED: bookings.filter((booking) => booking.status === "CONFIRMED").length,
    COMPLETED: bookings.filter((booking) => booking.status === "COMPLETED").length,
    CANCELLED: bookings.filter((booking) => booking.status === "CANCELLED").length,
  };

  const visible =
    status === "ALL" ? bookings : bookings.filter((booking) => booking.status === status);

  const activeLabel = FILTERS.find((filter) => filter.key === status)?.label ?? "All";

  return (
    <div>
      <div className="dash-page-head">
        <div>
          <p className="dash-eyebrow">Bookings</p>
          <h1 className="dash-h1">Requests</h1>
          <p className="dash-sub">
            {bookings.length === 0
              ? "Requests from the booking page will appear here."
              : counts.PENDING > 0
                ? `${counts.PENDING} request${counts.PENDING === 1 ? "" : "s"} waiting for a reply.`
                : "Every request has been handled. Confirm a request to keep the client informed."}
          </p>
        </div>

        <div className="dash-actions">
          <Link href="/book" target="_blank" className="dash-btn-soft">
            Open booking page <span aria-hidden>↗</span>
          </Link>
        </div>
      </div>

      {updated && <p className="admin-notice">Booking updated.</p>}

      <div className="dash-filters" role="navigation" aria-label="Filter bookings">
        {FILTERS.map((filter) => (
          <Link
            key={filter.key}
            href={filter.key === "ALL" ? "/admin/bookings" : `/admin/bookings?status=${filter.key}`}
            className={`dash-filter${status === filter.key ? " is-active" : ""}`}
            aria-current={status === filter.key ? "true" : undefined}
          >
            {filter.label}
            <span className="dash-filter-count">{counts[filter.key]}</span>
          </Link>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="dash-empty">
          <span className="dash-empty-icon" aria-hidden>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2.5" y="4" width="15" height="13.5" rx="2" />
              <path d="M6.5 2v4M13.5 2v4M2.5 8.5h15" />
            </svg>
          </span>
          <strong>
            {bookings.length === 0
              ? "No booking requests yet"
              : `No ${activeLabel.toLowerCase()} bookings`}
          </strong>
          <span>
            {bookings.length === 0
              ? "Requests from the booking page will appear here."
              : "Try a different filter to see the rest."}
          </span>
        </div>
      ) : (
        <ul className="dash-booking-list">
          {visible.map((booking: Booking) => (
            <li
              key={booking.id}
              className={`dash-booking is-${booking.status.toLowerCase()}`}
            >
              <div className="dash-booking-head">
                <span className="dash-booking-name">{booking.name}</span>
                <span className="dash-booking-service">{booking.service}</span>
                <span className="dash-status" data-status={booking.status}>
                  {STATUS_LABEL[booking.status]}
                </span>
                <span className="dash-booking-when">
                  {formatDateTime(booking.preferredAt)}
                </span>
              </div>

              <a href={`mailto:${booking.email}`} className="dash-booking-contact">
                <svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <rect x="2.5" y="4" width="15" height="12" rx="2" />
                  <path d="M3 5.5l7 5 7-5" />
                </svg>
                {booking.email}
              </a>

              {booking.notes && <p className="dash-booking-notes">{booking.notes}</p>}

              <div className="dash-booking-actions">
                {BOOKING_STATUSES.filter((next) => next !== booking.status).map((next) => (
                  <form key={next} action={updateBookingStatusAction}>
                    <input type="hidden" name="id" value={booking.id} />
                    <input type="hidden" name="status" value={next} />
                    <button
                      type="submit"
                      className={`dash-mini${next === "CANCELLED" ? " is-danger" : ""}`}
                    >
                      {ACTION_LABEL[next]}
                    </button>
                  </form>
                ))}

                <span
                  style={{
                    marginLeft: "auto",
                    alignSelf: "center",
                    fontSize: "11px",
                    color: "var(--text-3)",
                  }}
                >
                  Requested {formatDate(booking.createdAt)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
