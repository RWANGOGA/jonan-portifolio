import type { Metadata } from "next";
import Image from "next/image";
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

type FilterKey = "all" | "live" | "draft" | "featured";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "live", label: "Live" },
  { key: "draft", label: "Drafts" },
  { key: "featured", label: "Featured" },
];

function monogram(title: string): string {
  const words = title.split(/[\s—–-]+/).filter((word) => /[a-z0-9]/i.test(word));
  return ((words[0]?.[0] ?? "P") + (words[1]?.[0] ?? "")).toUpperCase();
}

export default async function AdminWorkPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string; status?: string }>;
}) {
  await requireStaff();

  const [projects, params] = await Promise.all([listProjects(), searchParams]);
  const { saved, deleted } = params;
  const status: FilterKey = FILTERS.some((filter) => filter.key === params.status)
    ? (params.status as FilterKey)
    : "all";

  const counts: Record<FilterKey, number> = {
    all: projects.length,
    live: projects.filter((project) => project.published).length,
    draft: projects.filter((project) => !project.published).length,
    featured: projects.filter((project) => project.featured).length,
  };

  const visible = projects.filter((project) => {
    if (status === "live") return project.published;
    if (status === "draft") return !project.published;
    if (status === "featured") return project.featured;
    return true;
  });

  const activeFilter = FILTERS.find((filter) => filter.key === status) ?? FILTERS[0];

  return (
    <div>
      <div className="dash-page-head">
        <div>
          <p className="dash-eyebrow">Work</p>
          <h1 className="dash-h1">Your portfolio</h1>
          <p className="dash-sub">
            {projects.length} {projects.length === 1 ? "project" : "projects"} — the public
            work page follows this order. Edit a project to change its position.
          </p>
        </div>

        <div className="dash-actions">
          <Link href="/admin/work/new" className="dash-btn-dark">
            New project
          </Link>
        </div>
      </div>

      {saved && <p className="admin-notice">Project saved.</p>}
      {deleted && <p className="admin-notice">Project deleted.</p>}

      <div className="dash-filters" role="navigation" aria-label="Filter projects">
        {FILTERS.map((filter) => (
          <Link
            key={filter.key}
            href={filter.key === "all" ? "/admin/work" : `/admin/work?status=${filter.key}`}
            className={`dash-filter${status === filter.key ? " is-active" : ""}`}
            aria-current={status === filter.key ? "true" : undefined}
          >
            {filter.label}
            <span className="dash-filter-count">{counts[filter.key]}</span>
          </Link>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="dash-empty">
          <span className="dash-empty-icon" aria-hidden>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2.5" y="5" width="15" height="11.5" rx="2" />
              <path d="M7 5V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1" />
            </svg>
          </span>
          <strong>
            {projects.length === 0
              ? "No projects yet"
              : `No ${activeFilter.label.toLowerCase()} projects`}
          </strong>
          <span>
            {projects.length === 0
              ? "Add your first project to start filling the work page."
              : "Try a different filter, or create a new project."}
          </span>
          <Link href="/admin/work/new" className="admin-btn" style={{ marginTop: 6 }}>
            Add a project
          </Link>
        </div>
      ) : (
        <div className="dash-work-grid">
          {visible.map((project) => (
            <article key={project.id} className="dash-work-card">
              <div className="dash-work-thumb">
                {project.coverImage ? (
                  <Image
                    src={project.coverImage}
                    alt=""
                    fill
                    sizes="(max-width: 700px) 100vw, 320px"
                    style={{ objectFit: "cover" }}
                  />
                ) : (
                  <div className="dash-work-placeholder" aria-hidden>
                    <span>{monogram(project.title)}</span>
                  </div>
                )}
              </div>

              <div className="dash-work-body">
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <span className={project.published ? "admin-pill-on" : "admin-pill-off"}>
                    {project.published ? "Live" : "Draft"}
                  </span>
                  {project.featured && <span className="admin-tag">Featured</span>}
                  {project.url && <span className="admin-tag">Linked</span>}
                </div>

                <h2 className="dash-work-title">
                  <Link href={`/admin/work/${project.id}`}>{project.title}</Link>
                </h2>

                <p className="dash-work-meta">
                  <span>{project.tag}</span>
                  <span aria-hidden>·</span>
                  <span>Order {project.sortOrder}</span>
                </p>

                <div className="dash-work-actions">
                  <Link href={`/admin/work/${project.id}`} className="dash-mini">
                    Edit
                  </Link>

                  <form action={togglePublishAction}>
                    <input type="hidden" name="id" value={project.id} />
                    <input
                      type="hidden"
                      name="published"
                      value={project.published ? "false" : "true"}
                    />
                    <button type="submit" className="dash-mini">
                      {project.published ? "Unpublish" : "Publish"}
                    </button>
                  </form>

                  <form action={deleteProjectAction} style={{ marginLeft: "auto" }}>
                    <input type="hidden" name="id" value={project.id} />
                    <ConfirmSubmit
                      label="Delete"
                      message={`Delete "${project.title}"? This cannot be undone.`}
                      className="dash-mini is-danger"
                    />
                  </form>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
