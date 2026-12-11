import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

/** Where uploaded images live. Compose points this at a persistent volume. */
export const UPLOAD_DIR =
  process.env.UPLOAD_DIR || path.join(process.cwd(), "uploads");

const EXTENSIONS: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/avif": ".avif",
};

const MAX_BYTES = 5 * 1024 * 1024;

/** Stores a public cover image and returns its permanent public path. */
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

  await mkdir(UPLOAD_DIR, { recursive: true });
  const name = `${randomUUID()}${extension}`;
  await writeFile(path.join(UPLOAD_DIR, name), Buffer.from(await file.arrayBuffer()));

  return { path: `/uploads/${name}` };
}
