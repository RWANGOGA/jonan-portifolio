import type { Metadata } from "next";
import AboutClient from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "About",
  description: "Software engineer working across full-stack development, cloud infrastructure, cybersecurity, and machine learning — based in East Africa, working with clients in Uganda and Japan.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | Akandwanaho Jonan",
    description: "Software engineer working across full-stack development, cloud infrastructure, cybersecurity, and machine learning — based in East Africa, working with clients in Uganda and Japan.",
    url: "/about",
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
