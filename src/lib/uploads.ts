import { randomUUID } from "node:crypto";
import { query } from "./db";

const EXTENSIONS: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/avif": ".avif",
};

const MAX_BYTES = 5 * 1024 * 1024;

/**
 * Stores a public cover image in Postgres and returns its permanent public
 * path.
 *
 * Covers live in the database rather than on disk because Vercel's filesystem
 * is ephemeral — a file written during one request is gone on the next
 * instance.
 */
export async function storeImage(
  file: File
): Promise<{ path: string } | { error: string }> {
  const extension = EXTENSIONS[file.type];
  if (!extension) {
    return { error: "Cover image must be a JPEG, PNG, WebP or AVIF file." };
  }
  if (file.size > MAX_BYTES) {
    return { error: "Cover image must be under 5 MB." };
  }

  const id = `${randomUUID()}${extension}`;
  await query("INSERT INTO media (id, content_type, data) VALUES ($1, $2, $3)", [
    id,
    file.type,
    Buffer.from(await file.arrayBuffer()),
  ]);

  return { path: `/uploads/${id}` };
}

/** Removes a previously stored cover. Safe to call with an empty value. */
export async function deleteImage(publicPath: string | null | undefined): Promise<void> {
  if (!publicPath) return;

  const id = publicPath.split("/").pop();
  if (!id) return;

  try {
    await query("DELETE FROM media WHERE id = $1", [id]);
  } catch (error) {
    // A failed cleanup must not block deleting or updating the project.
    console.error("[uploads] could not delete image:", error);
  }
}
