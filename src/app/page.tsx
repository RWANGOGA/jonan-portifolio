import type { Metadata } from "next";
import { connection } from "next/server";
import { meta, skills } from "@/lib/data";
import { listPublishedProjects } from "@/lib/projects";
import HomeClient from "@/components/HomeClient";

export const metadata: Metadata = {
  title: `${meta.name} — ${meta.title}`,
};

export const instant = false;

export default async function HomePage() {
  await connection();
  const featured = await listPublishedProjects(3);

  return (
    <HomeClient
      name={meta.name}
      tagline={meta.tagline}
      status={meta.status}
      skillChips={skills.flatMap(g => g.items).slice(0, 12)}
      featured={featured}
    />
  );
}
