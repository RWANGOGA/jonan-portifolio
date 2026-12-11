import { query } from "./db";

/** Display shape used by the public site. */
export type Project = {
  id: string;
  tag: string;
  title: string;
  description: string;
  url?: string;
  coverImage?: string;
};

/** Full record used by the dashboard. */
export type ProjectRecord = Project & {
  featured: boolean;
  published: boolean;
  sortOrder: number;
};

export type ProjectInput = {
  id?: string;
  tag: string;
  title: string;
  description: string;
  url?: string | null;
  coverImage?: string | null;
  featured: boolean;
  published: boolean;
  sortOrder: number;
};

type Row = {
  id: string;
  tag: string;
  title: string;
  description: string;
  url: string | null;
  cover_image: string | null;
  featured: boolean;
  published: boolean;
  sort_order: number;
};

const COLUMNS =
  "id, tag, title, description, url, cover_image, featured, published, sort_order";

function toRecord(row: Row): ProjectRecord {
  return {
    id: row.id,
    tag: row.tag,
    title: row.title,
    description: row.description,
    url: row.url ?? undefined,
    coverImage: row.cover_image ?? undefined,
    featured: row.featured,
    published: row.published,
    sortOrder: row.sort_order,
  };
}

/** Published projects, in the order the dashboard set. */
export async function listPublishedProjects(limit?: number): Promise<Project[]> {
  const rows = await query<Row>(
    `SELECT ${COLUMNS} FROM projects WHERE published = true
     ORDER BY sort_order ASC, created_at ASC
     ${limit ? "LIMIT $1" : ""}`,
    limit ? [limit] : []
  );
  return rows.map((row) => {
    const { featured, published, sortOrder, ...project } = toRecord(row);
    void featured;
    void published;
    void sortOrder;
    return project;
  });
}

/** Published projects marked as featured, in dashboard order. */
export async function listFeaturedProjects(limit?: number): Promise<Project[]> {
  const rows = await query<Row>(
    `SELECT ${COLUMNS} FROM projects WHERE published = true AND featured = true
     ORDER BY sort_order ASC, created_at ASC
     ${limit ? "LIMIT $1" : ""}`,
    limit ? [limit] : []
  );
  return rows.map((row) => {
    const { featured, published, sortOrder, ...project } = toRecord(row);
    void featured;
    void published;
    void sortOrder;
    return project;
  });
}

/** Every project, drafts included. */
export async function listProjects(): Promise<ProjectRecord[]> {
  const rows = await query<Row>(
    `SELECT ${COLUMNS} FROM projects ORDER BY sort_order ASC, created_at ASC`
  );
  return rows.map(toRecord);
}

export async function getProject(id: string): Promise<ProjectRecord | null> {
  const rows = await query<Row>(`SELECT ${COLUMNS} FROM projects WHERE id = $1`, [id]);
  return rows[0] ? toRecord(rows[0]) : null;
}

export function slugify(title: string): string {
  return (
    title
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "project"
  );
}

async function uniqueId(title: string): Promise<string> {
  const base = slugify(title);
  const rows = await query<{ id: string }>(
    "SELECT id FROM projects WHERE id = $1 OR id LIKE $2",
    [base, `${base}-%`]
  );
  const taken = new Set(rows.map((row) => row.id));
  if (!taken.has(base)) return base;
  let n = 2;
  while (taken.has(`${base}-${n}`)) n++;
  return `${base}-${n}`;
}

/** Create or update a project. Returns the project id. */
export async function saveProject(input: ProjectInput): Promise<string> {
  const id = input.id ?? (await uniqueId(input.title));

  await query(
    `INSERT INTO projects (id, tag, title, description, url, cover_image, featured, published, sort_order)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     ON CONFLICT (id) DO UPDATE SET
       tag = EXCLUDED.tag,
       title = EXCLUDED.title,
       description = EXCLUDED.description,
       url = EXCLUDED.url,
       cover_image = COALESCE(EXCLUDED.cover_image, projects.cover_image),
       featured = EXCLUDED.featured,
       published = EXCLUDED.published,
       sort_order = EXCLUDED.sort_order,
       updated_at = now()`,
    [
      id,
      input.tag,
      input.title,
      input.description,
      input.url || null,
      input.coverImage || null,
      input.featured,
      input.published,
      input.sortOrder,
    ]
  );

  return id;
}

export async function deleteProject(id: string): Promise<void> {
  await query("DELETE FROM projects WHERE id = $1", [id]);
}

export async function setProjectPublished(id: string, published: boolean): Promise<void> {
  await query("UPDATE projects SET published = $2, updated_at = now() WHERE id = $1", [
    id,
    published,
  ]);
}

/** Highest sort order currently in use, so new projects land at the end. */
export async function nextSortOrder(): Promise<number> {
  const rows = await query<{ max: number | null }>(
    "SELECT MAX(sort_order) AS max FROM projects"
  );
  return (rows[0]?.max ?? -1) + 1;
}
