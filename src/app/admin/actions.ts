"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { hashPassword, requireOwner, requireStaff } from "@/lib/auth";
import { query } from "@/lib/db";
import {
  deleteProject,
  getProject,
  nextSortOrder,
  saveProject,
  setProjectPublished,
} from "@/lib/projects";
import { BOOKING_STATUSES, setBookingStatus, type BookingStatus } from "@/lib/bookings";
import { deleteImage, storeImage } from "@/lib/uploads";

export type ActionState = { error?: string };

function text(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

export async function saveProjectAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireStaff();

  const id = text(formData, "id") || undefined;
  const title = text(formData, "title");
  const tag = text(formData, "tag");
  const description = text(formData, "description");
  const url = text(formData, "url");
  const featured = formData.get("featured") === "on";
  const published = formData.get("published") === "on";
  const rawSortOrder = text(formData, "sortOrder");
  const sortOrder = rawSortOrder ? Number(rawSortOrder) : await nextSortOrder();

  if (!title) return { error: "Title is required." };
  if (!tag) return { error: "Tag is required." };
  if (description.length < 20) {
    return { error: "Description must be at least 20 characters." };
  }
  if (url && !/^https?:\/\//i.test(url)) {
    return { error: "Link must start with http:// or https://" };
  }

  let coverImage: string | null = null;
  const cover = formData.get("cover");
  if (cover instanceof File && cover.size > 0) {
    const stored = await storeImage(cover);
    if ("error" in stored) return { error: stored.error };
    coverImage = stored.path;
  }

  const previous = id ? await getProject(id) : null;

  await saveProject({
    id,
    title,
    tag,
    description,
    url,
    coverImage,
    featured,
    published,
    sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0,
  });

  // Replacing a cover should not leave the old one in the database forever.
  if (coverImage && previous?.coverImage && previous.coverImage !== coverImage) {
    await deleteImage(previous.coverImage);
  }

  revalidatePath("/");
  revalidatePath("/work");
  revalidatePath("/admin/work");
  redirect("/admin/work?saved=1");
}

export async function togglePublishAction(formData: FormData): Promise<void> {
  await requireStaff();
  const id = text(formData, "id");
  const published = formData.get("published") === "true";
  if (!id) return;

  await setProjectPublished(id, published);
  revalidatePath("/");
  revalidatePath("/work");
  revalidatePath("/admin/work");
}

export async function deleteProjectAction(formData: FormData): Promise<void> {
  await requireStaff();
  const id = text(formData, "id");
  if (!id) return;

  const project = await getProject(id);
  await deleteProject(id);
  if (project?.coverImage) await deleteImage(project.coverImage);
  revalidatePath("/");
  revalidatePath("/work");
  revalidatePath("/admin/work");
  redirect("/admin/work?deleted=1");
}

export async function updateBookingStatusAction(formData: FormData): Promise<void> {
  await requireStaff();
  const id = text(formData, "id");
  const status = text(formData, "status") as BookingStatus;
  if (!id || !BOOKING_STATUSES.includes(status)) return;

  await setBookingStatus(id, status);
  revalidatePath("/admin/bookings");
  revalidatePath("/portal");
  redirect("/admin/bookings?updated=1");
}

export async function createStaffAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireOwner();

  const name = text(formData, "name");
  const email = text(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!name || !email) return { error: "Name and email are required." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Please enter a valid email address." };
  }
  if (password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }

  const existing = await query<{ id: string }>("SELECT id FROM users WHERE email = $1", [
    email,
  ]);
  if (existing[0]) return { error: "An account with that email already exists." };

  await query(
    `INSERT INTO users (email, name, password_hash, role)
     VALUES ($1, $2, $3, 'STAFF')`,
    [email, name, await hashPassword(password)]
  );

  revalidatePath("/admin/team");
  redirect("/admin/team?created=1");
}

export async function removeStaffAction(formData: FormData): Promise<void> {
  const owner = await requireOwner();
  const id = text(formData, "id");
  if (!id || id === owner.id) return;

  await query("DELETE FROM users WHERE id = $1 AND role = 'STAFF'", [id]);
  revalidatePath("/admin/team");
  redirect("/admin/team?removed=1");
}
