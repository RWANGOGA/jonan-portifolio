import type { Metadata } from "next";
import { meta } from "@/lib/data";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected projects and applied research across full-stack engineering, cloud, cybersecurity, machine learning, and civic technology.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: `Work | ${meta.name}`,
    description: "Selected projects and applied research across full-stack engineering, cloud, cybersecurity, machine learning, and civic technology.",
    url: "/work",
  },
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
