import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { requireClient } from "@/lib/auth";
import { logoutAction } from "@/app/(auth)/actions";

export const metadata: Metadata = {
  title: "Your account",
  robots: { index: false, follow: false },
};

export const instant = false;

export default async function PortalPage() {
  const user = await requireClient();
  if (user.role !== "CLIENT") redirect("/admin");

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

      <div className="admin-panel">
        <h2 className="admin-section-title" style={{ marginTop: 0 }}>Your workspace</h2>
        <p style={{ fontSize: "13px", color: "var(--text-2)", lineHeight: 1.8 }}>
          Your bookings and project progress will appear here. The booking system is the
          next piece being built — until then, use the contact page to reach me directly.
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
