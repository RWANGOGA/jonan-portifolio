import type { Metadata } from "next";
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
      <h1 className="admin-title">New project</h1>
      <p className="admin-subtitle">It appears on the public work page as soon as it is published.</p>

      <div className="admin-panel">
        <ProjectForm
          action={saveProjectAction}
          tags={tags}
          nextSortOrder={await nextSortOrder()}
        />
      </div>
    </div>
  );
}
