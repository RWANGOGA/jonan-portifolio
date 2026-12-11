import type { Metadata } from "next";
import { requireOwner } from "@/lib/auth";
import { query } from "@/lib/db";
import StaffForm from "@/components/admin/StaffForm";
import { createStaffAction, removeStaffAction } from "../actions";
import ConfirmSubmit from "@/components/admin/ConfirmSubmit";

export const metadata: Metadata = {
  title: "Team",
  robots: { index: false, follow: false },
};

type TeamMember = {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "STAFF" | "CLIENT";
};

export const instant = false;

export default async function TeamPage({
  searchParams,
}: {
  searchParams: Promise<{ created?: string; removed?: string }>;
}) {
  const owner = await requireOwner();
  const { created, removed } = await searchParams;

  const members = await query<TeamMember>(
    "SELECT id, name, email, role FROM users WHERE role IN ('ADMIN', 'STAFF') ORDER BY role, created_at"
  );
  const clients = await query<{ count: string }>(
    "SELECT COUNT(*)::text AS count FROM users WHERE role = 'CLIENT'"
  );

  return (
    <div>
      <h1 className="admin-title">Team</h1>
      <p className="admin-subtitle">
        Staff accounts can manage work and bookings. Only you can add or remove them.
      </p>

      {created && <p className="admin-notice">Staff account created.</p>}
      {removed && <p className="admin-notice">Staff account removed.</p>}

      <div className="admin-panel" style={{ marginBottom: "36px" }}>
        <h2 className="admin-section-title" style={{ marginTop: 0 }}>Add a staff account</h2>
        <StaffForm action={createStaffAction} />
      </div>

      <h2 className="admin-section-title">People with dashboard access</h2>
      <ul style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "32px" }}>
        {members.map((member) => (
          <li
            key={member.id}
            className="admin-card"
            style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}
          >
            <div style={{ flex: "1 1 220px", minWidth: 0 }}>
              <p style={{ fontSize: "14px", fontWeight: 600 }}>{member.name}</p>
              <p style={{ fontSize: "12px", color: "var(--text-3)" }}>{member.email}</p>
            </div>
            <span className="admin-tag">{member.role === "ADMIN" ? "Owner" : "Staff"}</span>
            {member.id !== owner.id && member.role === "STAFF" && (
              <form action={removeStaffAction}>
                <input type="hidden" name="id" value={member.id} />
                <ConfirmSubmit
                  label="Remove"
                  message={`Remove ${member.name}'s dashboard access?`}
                />
              </form>
            )}
          </li>
        ))}
      </ul>

      <p style={{ fontSize: "12px", color: "var(--text-3)" }}>
        {clients[0]?.count ?? 0} client {(clients[0]?.count ?? "0") === "1" ? "account" : "accounts"} registered.
        Clients sign themselves up and only see their own portal.
      </p>
    </div>
  );
}
