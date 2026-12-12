"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { BOOKING_SERVICES } from "@/lib/booking-options";
import { createBooking } from "@/lib/bookings";
import { notifyBooking } from "@/lib/notify";
import { checkRateLimit, requestKey } from "@/lib/rate-limit";

export type BookingFormState = { error?: string };

function text(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

export async function requestBookingAction(
  _prev: BookingFormState,
  formData: FormData
): Promise<BookingFormState> {
  const user = await getSessionUser();

  // Hidden field humans never see. Bots that fill every input get rejected.
  if (text(formData, "website")) {
    return { error: "Could not submit this request." };
  }

  const name = text(formData, "name") || user?.name || "";
  const email = (text(formData, "email") || user?.email || "").toLowerCase();
  const service = text(formData, "service");
  const preferredAt = text(formData, "preferredAt");
  const notes = text(formData, "notes");

  if (!name) return { error: "Please add your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Please enter a valid email address." };
  }
  if (!(BOOKING_SERVICES as readonly string[]).includes(service)) {
    return { error: "Please choose what you need help with." };
  }

  if (!(await checkRateLimit(await requestKey("booking", email), 5, 60 * 60))) {
    return {
      error: "Too many booking requests from this device. Please try again later.",
    };
  }

  let preferred: string | null = null;
  if (preferredAt) {
    const parsed = new Date(preferredAt);
    if (Number.isNaN(parsed.getTime())) {
      return { error: "Please pick a valid date and time." };
    }
    preferred = parsed.toISOString();
  }

  await createBooking({
    userId: user?.id ?? null,
    name,
    email,
    service,
    preferredAt: preferred,
    notes: notes || null,
  });

  await notifyBooking({
    name,
    email,
    service,
    preferredAt: preferred,
    notes: notes || null,
  });

  revalidatePath("/admin/bookings");
  revalidatePath("/portal");
  redirect("/book?sent=1");
}
