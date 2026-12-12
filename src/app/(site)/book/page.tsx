import Link from "next/link";
import { getSessionUser } from "@/lib/auth";
import BookingForm from "@/components/BookingForm";
import { requestBookingAction } from "./actions";

export const instant = false;

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string }>;
}) {
  const { sent } = await searchParams;
  const user = await getSessionUser();

  return (
    <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "72px 32px 80px" }}>
      <p
        style={{
          fontSize: "11px",
          fontWeight: 500,
          letterSpacing: "1px",
          color: "var(--text-3)",
          textTransform: "uppercase",
          marginBottom: "40px",
        }}
      >
        Book a session
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 3fr",
          gap: "80px",
          alignItems: "start",
        }}
        className="contact-grid"
      >
        <div>
          <h1
            style={{
              fontSize: "clamp(26px, 4vw, 40px)",
              fontWeight: 500,
              letterSpacing: "-0.8px",
              lineHeight: 1.2,
              color: "var(--text)",
              marginBottom: "20px",
            }}
          >
            Request an appointment.
          </h1>
          <p style={{ fontSize: "15px", color: "var(--text-2)", lineHeight: 1.8, marginBottom: "24px" }}>
            Tell me what you need and when suits you. Every request is reviewed
            personally and I&apos;ll reply by email to confirm the time.
          </p>
          <p style={{ fontSize: "13px", color: "var(--text-3)", lineHeight: 1.8 }}>
            Signed in? Your request is saved to{" "}
            <Link href="/portal" style={{ color: "var(--text)", textDecoration: "underline" }}>
              your portal
            </Link>{" "}
            so you can follow its status. No account yet?{" "}
            <Link href="/signup" style={{ color: "var(--text)", textDecoration: "underline" }}>
              Create one
            </Link>
            .
          </p>
        </div>

        <div
          style={{
            backgroundColor: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "14px",
            padding: "32px",
          }}
        >
          {sent ? (
            <div>
              <h2 style={{ fontSize: "20px", fontWeight: 600, color: "var(--text)", marginBottom: "10px" }}>
                Request received
              </h2>
              <p style={{ fontSize: "14px", color: "var(--text-2)", lineHeight: 1.8, marginBottom: "20px" }}>
                Thank you — I&apos;ll review it and reply by email to confirm the
                time. Signed-in clients can track the status in the portal.
              </p>
              <Link href="/" style={{ fontSize: "13px", color: "var(--text)", textDecoration: "underline" }}>
                Back to home
              </Link>
            </div>
          ) : (
            <BookingForm
              action={requestBookingAction}
              defaults={{ name: user?.name, email: user?.email }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
