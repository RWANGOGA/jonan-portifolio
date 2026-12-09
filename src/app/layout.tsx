import type { Metadata } from "next";
import "./globals.css";
import { meta } from "@/lib/data";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const siteUrl =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${meta.name} — ${meta.title}`, template: `%s | ${meta.name}` },
  description: meta.bio,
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Nav />
        <main style={{ paddingTop: "64px" }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
