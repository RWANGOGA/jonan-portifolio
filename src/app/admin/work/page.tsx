import type { Metadata } from "next";
import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { listProjects } from "@/lib/projects";
import { deleteProjectAction, togglePublishAction } from "../actions";
import ConfirmSubmit from "@/components/admin/ConfirmSubmit";

export const metadata: Metadata = {
  title: "Work",
  robots: { index: false, follow: false },
};

export const instant = false;

export default async function AdminWorkPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string }>;
}) {
  await requireStaff();
  const projects = await listProjects();
  const { saved, deleted } = await searchParams;

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1 className="admin-title">Work</h1>
          <p className="admin-subtitle">
            {projects.length} {projects.length === 1 ? "project" : "projects"} — shown on
            the public work page in this order.
          </p>
        </div>
        <Link href="/admin/work/new" className="admin-btn">
          New project
        </Link>
      </div>

      {saved && <p className="admin-notice">Saved.</p>}
      {deleted && <p className="admin-notice">Project deleted.</p>}

      {projects.length === 0 ? (
        <p className="admin-empty">Nothing here yet. Add your first project.</p>
      ) : (
        <ul style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {projects.map((project) => (
            <li
              key={project.id}
              className="admin-card"
              style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}
            >
              <div style={{ flex: "1 1 240px", minWidth: 0 }}>
                <Link
                  href={`/admin/work/${project.id}`}
                  style={{ fontSize: "14px", fontWeight: 600, color: "var(--text)" }}
                >
                  {project.title}
                </Link>
                <p style={{ fontSize: "11px", color: "var(--text-3)", marginTop: "3px" }}>
                  {project.tag}
                  {project.featured ? " · featured" : ""}
                  {project.url ? " · linked" : ""}
                </p>
              </div>

              <span className={project.published ? "admin-pill-on" : "admin-pill-off"}>
                {project.published ? "Live" : "Draft"}
              </span>

              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <Link href={`/admin/work/${project.id}`} className="admin-btn-ghost">
                  Edit
                </Link>

                <form action={togglePublishAction}>
                  <input type="hidden" name="id" value={project.id} />
                  <input
                    type="hidden"
                    name="published"
                    value={project.published ? "false" : "true"}
                  />
                  <button type="submit" className="admin-btn-ghost">
                    {project.published ? "Unpublish" : "Publish"}
                  </button>
                </form>

                <form action={deleteProjectAction}>
                  <input type="hidden" name="id" value={project.id} />
                  <ConfirmSubmit
                    label="Delete"
                    message={`Delete "${project.title}"? This cannot be undone.`}
                  />
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
