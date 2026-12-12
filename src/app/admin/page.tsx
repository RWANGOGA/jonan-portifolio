import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { query } from "@/lib/db";
import { listProjects } from "@/lib/projects";
import { listBookings } from "@/lib/bookings";
import { formatDateTime } from "@/lib/format";

export const metadata: Metadata = {
  title: "Overview",
  robots: { index: false, follow: false },
};

export const instant = false;

function initials(title: string): string {
  const words = title.split(/[\s—–-]+/).filter((word) => /[a-z0-9]/i.test(word));
  return ((words[0]?.[0] ?? "P") + (words[1]?.[0] ?? "")).toUpperCase();
}

export default async function AdminOverviewPage() {
  const user = await requireStaff();

  const [projects, bookings, staff] = await Promise.all([
    listProjects(),
    listBookings(),
    query<{ role: string; count: string }>(
      "SELECT role, COUNT(*)::text AS count FROM users GROUP BY role"
    ),
  ]);

  const published = projects.filter((project) => project.published).length;
  const drafts = projects.length - published;
  const pending = bookings.filter((booking) => booking.status === "PENDING");
  const team = staff
    .filter((row) => row.role !== "CLIENT")
    .reduce((total, row) => total + Number(row.count), 0);
  const clients = Number(staff.find((row) => row.role === "CLIENT")?.count ?? 0);

  const firstName = user.name.split(" ")[0] || "there";

  const stats = [
    {
      label: "Published",
      value: published,
      hint: published === 0 ? "Nothing live yet" : "Visible on the public site",
    },
    {
      label: "Drafts",
      value: drafts,
      hint: drafts === 0 ? "No drafts waiting" : "Hidden from visitors",
    },
    {
      label: "Pending",
      value: pending.length,
      hint: pending.length === 0 ? "No replies needed" : "Bookings awaiting reply",
    },
    {
      label: "Team",
      value: team,
      hint: `${clients} client${clients === 1 ? "" : "s"} registered`,
    },
  ];

  return (
    <div>
      <div className="dash-page-head">
        <div>
          <p className="dash-eyebrow">Overview</p>
          <h1 className="dash-h1">Welcome back, {firstName}.</h1>
          <p className="dash-sub">
            Everything you change here is reflected on the public site immediately.
            {pending.length > 0
              ? ` ${pending.length} booking${pending.length === 1 ? "" : "s"} still need a reply.`
              : " You have no bookings waiting."}
          </p>
        </div>

        <div className="dash-actions">
          <Link href="/admin/work/new" className="dash-btn-dark">
            New project
          </Link>
          <Link href="/admin/work" className="admin-btn-ghost">
            Manage work
          </Link>
        </div>
      </div>

      <div className="dash-stats">
        {stats.map((stat) => (
          <div key={stat.label} className="dash-stat">
            <p className="dash-stat-value">{stat.value}</p>
            <p className="dash-stat-label">{stat.label}</p>
            <p className="dash-stat-hint">{stat.hint}</p>
          </div>
        ))}
      </div>

      <div className="dash-quick">
        <Link href="/admin/work/new">
          <span className="dash-quick-icon" aria-hidden>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M10 4v12M4 10h12" />
            </svg>
          </span>
          <span className="dash-quick-text">
            <strong>Add a project</strong>
            <span>Publish new work</span>
          </span>
        </Link>

        <Link href="/admin/bookings">
          <span className="dash-quick-icon" aria-hidden>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2.5" y="4" width="15" height="13.5" rx="2" />
              <path d="M6.5 2v4M13.5 2v4M2.5 8.5h15" />
            </svg>
          </span>
          <span className="dash-quick-text">
            <strong>Review bookings</strong>
            <span>{pending.length} awaiting reply</span>
          </span>
        </Link>

        <Link href="/work" target="_blank">
          <span className="dash-quick-icon" aria-hidden>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 13l6-6M8 7h5v5" />
              <path d="M15 12.5V16a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 16V6.5A1.5 1.5 0 0 1 4 5h3.5" />
            </svg>
          </span>
          <span className="dash-quick-text">
            <strong>View public site</strong>
            <span>See what visitors see</span>
          </span>
        </Link>
      </div>

      <div className="dash-grid">
        <section className="dash-panel">
          <div className="dash-panel-head">
            <h2 className="dash-panel-title">Recently updated</h2>
            <Link href="/admin/work" className="dash-panel-link">
              View all
            </Link>
          </div>

          {projects.length === 0 ? (
            <div className="dash-panel-pad">
              <div className="dash-empty">
                <span className="dash-empty-icon" aria-hidden>
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <path d="M10 4v12M4 10h12" />
                  </svg>
                </span>
                <strong>No projects yet</strong>
                <span>Add your first project to start filling the work page.</span>
                <Link href="/admin/work/new" className="admin-btn" style={{ marginTop: 6 }}>
                  Add a project
                </Link>
              </div>
            </div>
          ) : (
            <div className="dash-panel-body">
              <ul className="dash-list">
                {projects.slice(0, 5).map((project) => (
                  <li key={project.id}>
                    <Link href={`/admin/work/${project.id}`} className="dash-item">
                      {project.coverImage ? (
                        <span className="dash-thumb">
                          <Image
                            src={project.coverImage}
                            alt=""
                            fill
                            sizes="54px"
                            style={{ objectFit: "cover" }}
                          />
                        </span>
                      ) : (
                        <span className="dash-thumb-mono" aria-hidden>
                          {initials(project.title)}
                        </span>
                      )}

                      <span className="dash-item-main">
                        <span className="dash-item-title" title={project.title}>{project.title}</span>
                        <span className="dash-item-meta">
                          {project.tag}
                          {project.featured ? " · featured" : ""}
                        </span>
                      </span>

                      <span
                        className={`dash-item-end ${
                          project.published ? "admin-pill-on" : "admin-pill-off"
                        }`}
                      >
                        {project.published ? "Live" : "Draft"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section className="dash-panel">
          <div className="dash-panel-head">
            <h2 className="dash-panel-title">Needs a reply</h2>
            <Link href="/admin/bookings" className="dash-panel-link">
              All bookings
            </Link>
          </div>

          {pending.length === 0 ? (
            <div className="dash-panel-pad">
              <div className="dash-empty">
                <span className="dash-empty-icon" aria-hidden>
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 10.5l4 4 8-9" />
                  </svg>
                </span>
                <strong>All caught up</strong>
                <span>No booking requests are waiting for you.</span>
              </div>
            </div>
          ) : (
            <div className="dash-panel-body">
              <ul className="dash-list">
                {pending.slice(0, 4).map((booking) => (
                  <li key={booking.id}>
                    <Link href="/admin/bookings" className="dash-item">
                      <span className="dash-item-main">
                        <span className="dash-item-title">{booking.name}</span>
                        <span className="dash-item-meta">{booking.service}</span>
                        <span className="dash-item-meta">{formatDateTime(booking.preferredAt)}</span>
                      </span>
                      <span className="dash-status dash-item-end" data-status="PENDING">
                        New
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
