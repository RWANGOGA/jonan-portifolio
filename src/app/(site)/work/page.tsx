import { connection } from "next/server";
import { listPublishedProjects } from "@/lib/projects";
import WorkClient from "./WorkClient";

export const instant = false;

export default async function WorkPage() {
  await connection();
  const projects = await listPublishedProjects();
  return <WorkClient projects={projects} />;
}
