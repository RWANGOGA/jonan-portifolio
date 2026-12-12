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
  fontSize: "10.5px",
  fontWeight: 700,
  letterSpacing: "0.7px",
  textTransform: "uppercase",
  color: "var(--text-3)",
  marginBottom: "6px",
};

const hintStyle: React.CSSProperties = {
  fontSize: "11px",
  color: "var(--text-3)",
  marginTop: "6px",
  lineHeight: 1.5,
};

export default function ProjectForm({ action, project, tags, nextSortOrder }: Props) {
  const [state, formAction, pending] = useActionState(action, {});
  const editing = Boolean(project);

  return (
    <form action={formAction} style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
      {project && <input type="hidden" name="id" value={project.id} />}

      <div>
        <label htmlFor="title" style={labelStyle}>
          Title
        </label>
        <input
          id="title"
          name="title"
          required
          defaultValue={project?.title ?? ""}
          className="admin-input"
          placeholder="e.g. AI Dojo — Japanese Language Trainer"
        />
      </div>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 132px", gap: "14px" }}
        className="admin-form-row"
      >
        <div>
          <label htmlFor="tag" style={labelStyle}>
            Category
          </label>
          <input
            id="tag"
            name="tag"
            required
            list="project-tags"
            defaultValue={project?.tag ?? ""}
            className="admin-input"
            placeholder="e.g. Platform, Research"
          />
          <datalist id="project-tags">
            {tags.map((tag) => (
              <option key={tag} value={tag} />
            ))}
          </datalist>
        </div>

        <div>
          <label htmlFor="sortOrder" style={labelStyle}>
            Position
          </label>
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
        <label htmlFor="description" style={labelStyle}>
          Description
        </label>
        <textarea
          id="description"
          name="description"
          required
          rows={7}
          defaultValue={project?.description ?? ""}
          className="admin-input"
          placeholder="What it is, what you built, and the stack behind it."
          style={{ resize: "vertical", lineHeight: 1.65 }}
        />
        <p style={hintStyle}>
          Shown on the work page. Lead with the outcome, then the technical detail.
        </p>
      </div>

      <div>
        <label htmlFor="url" style={labelStyle}>
          Live link <span style={{ fontWeight: 500, textTransform: "none", letterSpacing: 0 }}>(optional)</span>
        </label>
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
        <label htmlFor="cover" style={labelStyle}>
          Cover image <span style={{ fontWeight: 500, textTransform: "none", letterSpacing: 0 }}>(optional)</span>
        </label>

        {project?.coverImage && (
          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "280px",
              aspectRatio: "16 / 9",
              borderRadius: "10px",
              overflow: "hidden",
              border: "1px solid var(--border)",
              marginBottom: "10px",
              backgroundColor: "var(--bg-card-2)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.coverImage}
              alt=""
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        )}

        <input
          id="cover"
          name="cover"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          className="admin-file"
        />
        <p style={hintStyle}>
          JPEG, PNG, WebP or AVIF, up to 5 MB. Leave empty to keep the current image.
        </p>
      </div>

      <div>
        <span style={labelStyle}>Visibility</span>
        <div className="dash-toggles">
          <label className="dash-toggle">
            <input
              type="checkbox"
              name="published"
              defaultChecked={project?.published ?? true}
            />
            <span className="dash-toggle-text">
              <strong>Published</strong>
              <span>Visible on the public site</span>
            </span>
          </label>

          <label className="dash-toggle">
            <input
              type="checkbox"
              name="featured"
              defaultChecked={project?.featured ?? false}
            />
            <span className="dash-toggle-text">
              <strong>Featured</strong>
              <span>Highlighted on the home page</span>
            </span>
          </label>
        </div>
      </div>

      {state?.error && (
        <p role="alert" className="admin-error">
          {state.error}
        </p>
      )}

      <div
        style={{
          display: "flex",
          gap: "10px",
          alignItems: "center",
          paddingTop: "6px",
          borderTop: "1px solid var(--border)",
          marginTop: "2px",
        }}
      >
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
