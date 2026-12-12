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

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

export default async function TeamPage({
  searchParams,
}: {
  searchParams: Promise<{ created?: string; removed?: string }>;
}) {
  const owner = await requireOwner();
  const { created, removed } = await searchParams;

  const [members, clients] = await Promise.all([
    query<TeamMember>(
      "SELECT id, name, email, role FROM users WHERE role IN ('ADMIN', 'STAFF') ORDER BY role, created_at"
    ),
    query<{ count: string }>(
      "SELECT COUNT(*)::text AS count FROM users WHERE role = 'CLIENT'"
    ),
  ]);

  const clientCount = Number(clients[0]?.count ?? 0);
  const staffCount = members.filter((member) => member.role === "STAFF").length;

  return (
    <div>
      <div className="dash-page-head">
        <div>
          <p className="dash-eyebrow">Team</p>
          <h1 className="dash-h1">Who has access</h1>
          <p className="dash-sub">
            Staff can manage work and bookings. Only you can invite or remove people.
            Clients sign themselves up and only see their own portal.
          </p>
        </div>
      </div>

      {created && <p className="admin-notice">Staff account created.</p>}
      {removed && <p className="admin-notice">Staff account removed.</p>}

      <div className="dash-split">
        <div>
          <section className="dash-panel" style={{ marginBottom: 14 }}>
            <div className="dash-panel-head">
              <h2 className="dash-panel-title">Dashboard access</h2>
              <span className="dash-panel-link">
                {members.length} {members.length === 1 ? "person" : "people"}
              </span>
            </div>

            <div className="dash-panel-body">
              <ul className="dash-list">
                {members.map((member) => (
                  <li key={member.id} className="dash-item">
                    <span className="dash-avatar" aria-hidden>
                      {initials(member.name)}
                    </span>

                    <span className="dash-item-main">
                      <span className="dash-item-title">
                        {member.name}
                        {member.id === owner.id ? " (you)" : ""}
                      </span>
                      <span className="dash-item-meta">{member.email}</span>
                    </span>

                    <span
                      className={
                        member.role === "ADMIN" ? "admin-pill-on" : "dash-status"
                      }
                      data-status={member.role === "STAFF" ? "CONFIRMED" : undefined}
                    >
                      {member.role === "ADMIN" ? "Owner" : "Staff"}
                    </span>

                    {member.id !== owner.id && member.role === "STAFF" && (
                      <form action={removeStaffAction}>
                        <input type="hidden" name="id" value={member.id} />
                        <ConfirmSubmit
                          label="Remove"
                          message={`Remove ${member.name}'s dashboard access?`}
                          className="dash-mini is-danger"
                        />
                      </form>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="dash-panel">
            <div className="dash-panel-head">
              <h2 className="dash-panel-title">Clients</h2>
            </div>
            <div className="dash-panel-pad">
              <p style={{ fontSize: "13px", color: "var(--text-2)", lineHeight: 1.7 }}>
                <strong style={{ color: "var(--text)" }}>{clientCount}</strong> client
                {clientCount === 1 ? " account" : " accounts"} registered. Clients book
                sessions and follow their status in the portal — they never see this
                dashboard.
              </p>
            </div>
          </section>
        </div>

        <section className="dash-panel">
          <div className="dash-panel-head">
            <h2 className="dash-panel-title">Invite staff</h2>
            <span className="dash-panel-link">{staffCount} active</span>
          </div>
          <div className="dash-panel-pad">
            <StaffForm action={createStaffAction} />
          </div>
        </section>
      </div>
    </div>
  );
}
