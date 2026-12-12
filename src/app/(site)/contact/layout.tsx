import type { Metadata } from "next";
import { meta } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${meta.name} — available for product engineering, cloud, security, and machine learning work.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact | ${meta.name}`,
    description: `Get in touch with ${meta.name} — available for product engineering, cloud, security, and machine learning work.`,
    url: "/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
