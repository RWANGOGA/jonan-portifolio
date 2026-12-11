type BookingNotice = {
  name: string;
  email: string;
  service: string;
  preferredAt: string | null;
  notes: string | null;
};

/**
 * Emails a new booking request to the site owner through Formspree.
 *
 * Configure `FORMSPREE_BOOKING_ID` (or reuse `NEXT_PUBLIC_FORMSPREE_ID`) with a
 * Formspree form ID. When unset, the booking is still stored in Postgres and
 * appears in the dashboard — only the email notification is skipped.
 */
export async function notifyBooking(notice: BookingNotice): Promise<void> {
  const id = process.env.FORMSPREE_BOOKING_ID || process.env.NEXT_PUBLIC_FORMSPREE_ID;
  if (!id) {
    console.info(
      "[booking] No Formspree form ID configured; booking stored without an email notification."
    );
    return;
  }

  const formspreeUrl = `https://formspree.io/f/${id}`;

  try {
    const response = await fetch(formspreeUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: `New booking request: ${notice.service}`,
        name: notice.name,
        email: notice.email,
        service: notice.service,
        preferredAt: notice.preferredAt ?? "Not specified",
        notes: notice.notes ?? "",
        _replyto: notice.email,
      }),
    });

    if (!response.ok) {
      console.error(
        "[booking] Formspree notification failed:",
        response.status,
        await response.text()
      );
    }
  } catch (error) {
    // Email is best-effort; the booking is already saved.
    console.error("[booking] Formspree notification request failed:", error);
  }
}
