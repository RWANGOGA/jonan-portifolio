import type { Metadata } from "next";
import { meta, projects, skills } from "@/lib/data";
import HomeClient from "@/components/HomeClient";

export const metadata: Metadata = {
  title: `${meta.name} — ${meta.title}`,
};

export default function HomePage() {
  return (
    <HomeClient
      name={meta.name}
      tagline={meta.tagline}
      status={meta.status}
      skillChips={skills.flatMap(g => g.items).slice(0, 12)}
      featured={projects.slice(0, 3)}
    />
  );
}
