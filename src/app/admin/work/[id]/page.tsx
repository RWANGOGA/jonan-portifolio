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
      <div className="admin-header">
        <div>
          <h1 className="admin-title">{project.title}</h1>
          <p className="admin-subtitle">
            {project.published ? "Live on the public site." : "Draft — not visible publicly."}
          </p>
        </div>
        {project.published && (
          <Link href="/work" target="_blank" className="admin-btn-ghost">
            View page
          </Link>
        )}
      </div>

      <div className="admin-panel">
        <ProjectForm
          action={saveProjectAction}
          project={project}
          tags={tags}
          nextSortOrder={project.sortOrder}
        />
      </div>
    </div>
  );
}
