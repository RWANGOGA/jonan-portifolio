import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/auth";
import { getProject, listProjects } from "@/lib/projects";
import ProjectForm from "@/components/admin/ProjectForm";
import { saveProjectAction } from "../../actions";

export const metadata: Metadata = {
  title: "Edit project",
  robots: { index: false, follow: false },
};

export const instant = false;

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireStaff();
  const { id } = await params;
  const project = await getProject(id);
  if (!project) notFound();

  const projects = await listProjects();
  const tags = Array.from(new Set(projects.map((item) => item.tag)));

  return (
    <div>
      <div className="dash-page-head">
        <div>
          <p className="dash-eyebrow">Work / Edit</p>
          <h1 className="dash-h1">{project.title}</h1>
          <p className="dash-sub">
            {project.published
              ? "Live on the public site. Changes publish immediately."
              : "Draft — not visible to visitors yet."}
          </p>
        </div>

        <div className="dash-actions">
          <Link href="/admin/work" className="admin-btn-ghost">
            Back to work
          </Link>
          {project.published && (
            <Link href="/work" target="_blank" className="dash-btn-dark">
              View page <span aria-hidden>↗</span>
            </Link>
          )}
        </div>
      </div>

      <div className="dash-form-grid">
        <div className="admin-panel">
          <ProjectForm
            action={saveProjectAction}
            project={project}
            tags={tags}
            nextSortOrder={project.sortOrder}
          />
        </div>

        <aside className="dash-aside">
          <div className="dash-aside-card">
            <h2 className="dash-aside-title">Status</h2>
            <dl className="dash-facts">
              <div className="dash-fact">
                <dt>Visibility</dt>
                <dd>
                  <span className={project.published ? "admin-pill-on" : "admin-pill-off"}>
                    {project.published ? "Live" : "Draft"}
                  </span>
                </dd>
              </div>
              <div className="dash-fact">
                <dt>Home page</dt>
                <dd>{project.featured ? "Featured" : "Not featured"}</dd>
              </div>
              <div className="dash-fact">
                <dt>Order</dt>
                <dd>{project.sortOrder}</dd>
              </div>
              <div className="dash-fact">
                <dt>Category</dt>
                <dd>{project.tag}</dd>
              </div>
            </dl>
          </div>

          <div className="dash-aside-card">
            <h2 className="dash-aside-title">Details</h2>
            <dl className="dash-facts">
              <div className="dash-fact">
                <dt>Slug</dt>
                <dd style={{ fontFamily: "ui-monospace, SFMono-Regular, monospace", fontSize: "11px" }}>
                  {project.id}
                </dd>
              </div>
              <div className="dash-fact">
                <dt>Live link</dt>
                <dd style={{ maxWidth: "160px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {project.url ? (
                    <a href={project.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>
                      Visit
                    </a>
                  ) : (
                    "None"
                  )}
                </dd>
              </div>
            </dl>
            <p className="dash-aside-copy" style={{ marginTop: "10px" }}>
              Replacing the cover updates the image on every card that uses this
              project. The old image is removed automatically.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
