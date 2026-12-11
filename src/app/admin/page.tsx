import type { Metadata } from "next";
import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { query } from "@/lib/db";
import { listProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export const instant = false;

export default async function AdminOverviewPage() {
  await requireStaff();

  const [projects, staff] = await Promise.all([
    listProjects(),
    query<{ role: string; count: string }>(
      "SELECT role, COUNT(*)::text AS count FROM users GROUP BY role"
    ),
  ]);

  const published = projects.filter((p) => p.published).length;
  const team = staff
    .filter((row) => row.role !== "CLIENT")
    .reduce((total, row) => total + Number(row.count), 0);
  const clients = Number(staff.find((row) => row.role === "CLIENT")?.count ?? 0);

  const stats = [
    { label: "Projects", value: projects.length },
    { label: "Published", value: published },
    { label: "Drafts", value: projects.length - published },
    { label: "Team", value: team },
    { label: "Clients", value: clients },
  ];

  return (
    <div>
      <h1 className="admin-title">Overview</h1>
      <p className="admin-subtitle">
        Manage the work shown on your site. Changes publish immediately.
      </p>

      <div className="admin-stats">
        {stats.map((stat) => (
          <div key={stat.label} className="admin-card">
            <p className="admin-stat-value">{stat.value}</p>
            <p className="admin-stat-label">{stat.label}</p>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "40px" }}>
        <Link href="/admin/work/new" className="admin-btn">
          Add a project
        </Link>
        <Link href="/admin/work" className="admin-btn-ghost">
          Manage work
        </Link>
        <Link href="/work" className="admin-btn-ghost" target="_blank">
          View public page
        </Link>
      </div>

      <h2 className="admin-section-title">Recently updated</h2>
      {projects.length === 0 ? (
        <p className="admin-empty">No projects yet.</p>
      ) : (
        <ul style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {projects.slice(0, 5).map((project) => (
            <li key={project.id}>
              <Link href={`/admin/work/${project.id}`} className="admin-row">
                <span style={{ fontWeight: 600 }}>{project.title}</span>
                <span className="admin-tag">{project.tag}</span>
                <span className={project.published ? "admin-pill-on" : "admin-pill-off"}>
                  {project.published ? "Live" : "Draft"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
