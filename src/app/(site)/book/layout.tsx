import type { Metadata } from "next";
import { meta } from "@/lib/data";

export const metadata: Metadata = {
  title: "Book a session",
  description: `Request an appointment with ${meta.name} — choose what you need, pick a time, and get a confirmation by email.`,
  alternates: { canonical: "/book" },
  openGraph: {
    title: `Book a session | ${meta.name}`,
    description: `Request an appointment with ${meta.name} — choose what you need, pick a time, and get a confirmation by email.`,
    url: "/book",
  },
};

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return children;
}
