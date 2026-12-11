"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { ProjectRecord } from "@/lib/projects";
import type { ActionState } from "@/app/admin/actions";

type Props = {
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
  project?: ProjectRecord;
  tags: string[];
  nextSortOrder: number;
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "11px",
  fontWeight: 600,
  letterSpacing: "0.6px",
  textTransform: "uppercase",
  color: "var(--text-3)",
  marginBottom: "6px",
};

export default function ProjectForm({ action, project, tags, nextSortOrder }: Props) {
  const [state, formAction, pending] = useActionState(action, {});
  const editing = Boolean(project);

  return (
    <form action={formAction} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {project && <input type="hidden" name="id" value={project.id} />}

      <div>
        <label htmlFor="title" style={labelStyle}>Title</label>
        <input
          id="title"
          name="title"
          required
          defaultValue={project?.title ?? ""}
          className="admin-input"
          placeholder="Project name"
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="admin-form-row">
        <div>
          <label htmlFor="tag" style={labelStyle}>Category</label>
          <input
            id="tag"
            name="tag"
            required
            list="project-tags"
            defaultValue={project?.tag ?? ""}
            className="admin-input"
            placeholder="Platform, Research, Health…"
          />
          <datalist id="project-tags">
            {tags.map((tag) => (
              <option key={tag} value={tag} />
            ))}
          </datalist>
        </div>

        <div>
          <label htmlFor="sortOrder" style={labelStyle}>Order</label>
          <input
            id="sortOrder"
            name="sortOrder"
            type="number"
            defaultValue={project?.sortOrder ?? nextSortOrder}
            className="admin-input"
          />
        </div>
      </div>

      <div>
        <label htmlFor="description" style={labelStyle}>Description</label>
        <textarea
          id="description"
          name="description"
          required
          rows={6}
          defaultValue={project?.description ?? ""}
          className="admin-input"
          placeholder="What it is, what you built, the stack."
        />
      </div>

      <div>
        <label htmlFor="url" style={labelStyle}>Link (optional)</label>
        <input
          id="url"
          name="url"
          type="url"
          defaultValue={project?.url ?? ""}
          className="admin-input"
          placeholder="https://"
        />
      </div>

      <div>
        <label htmlFor="cover" style={labelStyle}>Cover image (optional)</label>
        {project?.coverImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.coverImage}
            alt=""
            style={{
              display: "block",
              width: "100%",
              maxWidth: "260px",
              height: "auto",
              borderRadius: "8px",
              border: "1px solid var(--border)",
              marginBottom: "10px",
            }}
          />
        )}
        <input id="cover" name="cover" type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="admin-file" />
        <p style={{ fontSize: "11px", color: "var(--text-3)", marginTop: "6px" }}>
          JPEG, PNG, WebP or AVIF, up to 5 MB. Leave empty to keep the current image.
        </p>
      </div>

      <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
        <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px" }}>
          <input type="checkbox" name="published" defaultChecked={project?.published ?? true} />
          Published
        </label>
        <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px" }}>
          <input type="checkbox" name="featured" defaultChecked={project?.featured ?? false} />
          Featured on the home page
        </label>
      </div>

      {state?.error && (
        <p role="alert" className="admin-error">{state.error}</p>
      )}

      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        <button type="submit" className="admin-btn" disabled={pending}>
          {pending ? "Saving…" : editing ? "Save changes" : "Create project"}
        </button>
        <Link href="/admin/work" className="admin-btn-ghost">
          Cancel
        </Link>
      </div>
    </form>
  );
}
