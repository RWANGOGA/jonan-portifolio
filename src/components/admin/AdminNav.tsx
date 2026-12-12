"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type AdminNavItem = {
  href: string;
  label: string;
  icon: "overview" | "work" | "bookings" | "team";
  badge?: number;
};

const ICONS: Record<AdminNavItem["icon"], React.ReactNode> = {
  overview: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2.5" y="2.5" width="6" height="6" rx="1.4" />
      <rect x="11.5" y="2.5" width="6" height="6" rx="1.4" />
      <rect x="2.5" y="11.5" width="6" height="6" rx="1.4" />
      <rect x="11.5" y="11.5" width="6" height="6" rx="1.4" />
    </svg>
  ),
  work: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2.5" y="5" width="15" height="11.5" rx="2" />
      <path d="M7 5V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1" />
      <path d="M2.5 9.5h15" />
    </svg>
  ),
  bookings: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2.5" y="4" width="15" height="13.5" rx="2" />
      <path d="M6.5 2v4M13.5 2v4M2.5 8.5h15" />
      <path d="M6.8 12.4h.01M10 12.4h.01M13.2 12.4h.01" />
    </svg>
  ),
  team: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="7.2" cy="7" r="2.7" />
      <path d="M2.5 17c0-2.6 2.1-4.7 4.7-4.7s4.7 2.1 4.7 4.7" />
      <path d="M13.4 4.6a2.7 2.7 0 0 1 0 5.2M15 12.5c1.6.5 2.7 2 2.7 3.8" />
    </svg>
  ),
};

export default function AdminNav({ items }: { items: AdminNavItem[] }) {
  const pathname = usePathname() || "/admin";

  return (
    <nav className="dash-nav" aria-label="Dashboard">
      <p className="dash-nav-label">Workspace</p>

      {items.map((item) => {
        const active =
          item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`dash-nav-link${active ? " is-active" : ""}`}
          >
            <span className="dash-nav-icon">{ICONS[item.icon]}</span>
            <span className="dash-nav-text">{item.label}</span>
            {typeof item.badge === "number" && item.badge > 0 ? (
              <span className="dash-nav-badge">{item.badge}</span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
