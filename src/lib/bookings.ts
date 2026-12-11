import { query } from "./db";
import type { BookingStatus } from "./booking-options";

export { BOOKING_SERVICES, BOOKING_STATUSES } from "./booking-options";
export type { BookingStatus } from "./booking-options";

export type Booking = {
  id: string;
  name: string;
  email: string;
  service: string;
  preferredAt: string | null;
  notes: string | null;
  status: BookingStatus;
  createdAt: string;
};

export type BookingInput = {
  userId?: string | null;
  name: string;
  email: string;
  service: string;
  preferredAt?: string | null;
  notes?: string | null;
};

type Row = {
  id: string;
  name: string;
  email: string;
  service: string;
  preferred_at: Date | null;
  notes: string | null;
  status: BookingStatus;
  created_at: Date;
};

const COLUMNS = "id, name, email, service, preferred_at, notes, status, created_at";

function toBooking(row: Row): Booking {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    service: row.service,
    preferredAt: row.preferred_at ? row.preferred_at.toISOString() : null,
    notes: row.notes,
    status: row.status,
    createdAt: row.created_at.toISOString(),
  };
}

export async function createBooking(input: BookingInput): Promise<Booking> {
  const rows = await query<Row>(
    `INSERT INTO bookings (user_id, name, email, service, preferred_at, notes)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING ${COLUMNS}`,
    [
      input.userId ?? null,
      input.name,
      input.email,
      input.service,
      input.preferredAt ?? null,
      input.notes ?? null,
    ]
  );
  return toBooking(rows[0]);
}

export async function listBookings(): Promise<Booking[]> {
  const rows = await query<Row>(
    `SELECT ${COLUMNS} FROM bookings ORDER BY created_at DESC LIMIT 200`
  );
  return rows.map(toBooking);
}

export async function listBookingsForUser(userId: string): Promise<Booking[]> {
  const rows = await query<Row>(
    `SELECT ${COLUMNS} FROM bookings WHERE user_id = $1 ORDER BY created_at DESC`,
    [userId]
  );
  return rows.map(toBooking);
}

export async function countPendingBookings(): Promise<number> {
  const rows = await query<{ count: string }>(
    "SELECT COUNT(*)::text AS count FROM bookings WHERE status = 'PENDING'"
  );
  return Number(rows[0]?.count ?? 0);
}

export async function setBookingStatus(
  id: string,
  status: BookingStatus
): Promise<void> {
  await query(
    "UPDATE bookings SET status = $2, updated_at = now() WHERE id = $1",
    [id, status]
  );
}
