/**
 * Booking options shared by the public form (client) and the server code.
 * Kept free of database imports so client components can use it.
 */

export const BOOKING_SERVICES = [
  "Website or web app",
  "Mobile app",
  "AI / machine learning",
  "Cloud & DevOps",
  "Data dashboard",
  "Consultation call",
] as const;

export type BookingStatus = "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED";

export const BOOKING_STATUSES: BookingStatus[] = [
  "PENDING",
  "CONFIRMED",
  "COMPLETED",
  "CANCELLED",
];
