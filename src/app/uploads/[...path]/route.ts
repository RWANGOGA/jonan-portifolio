import { query } from "@/lib/db";

const NAME_PATTERN = /^[A-Za-z0-9-]+\.(jpg|jpeg|png|webp|avif)$/;

/** Serves uploaded images from Postgres at a permanent public URL. */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path: parts } = await params;
  const name = parts.join("/");

  if (!name || name.includes("..") || !NAME_PATTERN.test(name)) {
    return new Response("Not found", { status: 404 });
  }

  const rows = await query<{ content_type: string; data: Buffer }>(
    "SELECT content_type, data FROM media WHERE id = $1",
    [name]
  );
  const media = rows[0];
  if (!media) return new Response("Not found", { status: 404 });

  return new Response(new Uint8Array(media.data), {
    headers: {
      "Content-Type": media.content_type,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
