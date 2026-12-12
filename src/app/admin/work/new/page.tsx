import type { Metadata } from "next";
import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { listProjects, nextSortOrder } from "@/lib/projects";
import ProjectForm from "@/components/admin/ProjectForm";
import { saveProjectAction } from "../../actions";

export const metadata: Metadata = {
  title: "New project",
  robots: { index: false, follow: false },
};

export const instant = false;

export default async function NewProjectPage() {
  await requireStaff();
  const projects = await listProjects();
  const tags = Array.from(new Set(projects.map((project) => project.tag)));

  return (
    <div>
      <div className="dash-page-head">
        <div>
          <p className="dash-eyebrow">Work / New</p>
          <h1 className="dash-h1">Add a project</h1>
          <p className="dash-sub">
            It appears on the public work page as soon as it is published.
          </p>
        </div>

        <div className="dash-actions">
          <Link href="/admin/work" className="admin-btn-ghost">
            Back to work
          </Link>
        </div>
      </div>

      <div className="dash-form-grid">
        <div className="admin-panel">
          <ProjectForm
            action={saveProjectAction}
            tags={tags}
            nextSortOrder={await nextSortOrder()}
          />
        </div>

        <aside className="dash-aside">
          <div className="dash-aside-card">
            <h2 className="dash-aside-title">How it works</h2>
            <p className="dash-aside-copy">
              Published projects are visible immediately. Featured projects are also
              highlighted on the home page — keep that to your strongest three or four.
            </p>
          </div>

          <div className="dash-aside-card">
            <h2 className="dash-aside-title">Writing the description</h2>
            <ul
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                fontSize: "12px",
                color: "var(--text-2)",
                lineHeight: 1.6,
                paddingLeft: "16px",
                listStyle: "disc",
              }}
            >
              <li>Open with the problem and who it was for.</li>
              <li>Say what you built and the outcome.</li>
              <li>Name the stack without turning it into a list.</li>
              <li>Keep it to two or three sentences.</li>
            </ul>
          </div>

          <div className="dash-aside-card">
            <h2 className="dash-aside-title">Cover image</h2>
            <p className="dash-aside-copy">
              Use a 16:9 screenshot with real UI. Images are stored in the database, so
              they survive deployments. Maximum 5 MB.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
