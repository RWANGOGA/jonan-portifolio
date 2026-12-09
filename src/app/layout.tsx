import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { meta } from "@/lib/data";
import { siteUrl } from "@/lib/site";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: `${meta.name} — Portfolio`,
  title: { default: `${meta.name} — ${meta.title}`, template: `%s | ${meta.name}` },
  description: meta.bio,
  keywords: [
    "Jonan Akandwanaho",
    "software engineer",
    "full-stack developer",
    "cloud infrastructure",
    "cybersecurity",
    "machine learning",
    "Next.js",
    "FastAPI",
    "Uganda",
    "Japan",
  ],
  authors: [{ name: meta.name, url: meta.github }],
  creator: meta.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: meta.name,
    locale: "en_US",
    title: `${meta.name} — ${meta.title}`,
    description: meta.bio,
  },
  twitter: {
    card: "summary_large_image",
    title: `${meta.name} — ${meta.title}`,
    description: meta.bio,
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF8F5",
  colorScheme: "light",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: meta.name,
  jobTitle: meta.title,
  description: meta.tagline,
  url: siteUrl,
  email: `mailto:${meta.email}`,
  sameAs: [meta.github, meta.huggingface],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Nav />
        <main id="main" style={{ paddingTop: "64px" }}>{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
