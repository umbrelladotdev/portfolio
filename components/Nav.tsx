"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/content/site";

const links = [
  { href: "/travaux", label: "Travaux" },
  { href: "/a-propos", label: "À propos" },
  { href: "/parcours", label: "Parcours" },
  { href: "/distinctions", label: "Distinctions" },
  { href: "/notes", label: "Notes" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="nav">
      <div className="wrap">
        <Link href="/" className="brand" aria-label="umbrella.dev — accueil">
          umbrella<i>.</i>dev
        </Link>

        <nav className="nav-links" aria-label="Navigation principale">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
          <span className="lang" aria-hidden="true">
            <b>FR</b> / EN
          </span>
          <a className="btn btn--ghost" href={site.cv} download>
            CV
          </a>
        </nav>

        <details
          className="nav-mobile"
          open={open}
          onToggle={(e) => setOpen((e.target as HTMLDetailsElement).open)}
        >
          <summary aria-label="Ouvrir le menu">Menu</summary>
          <nav aria-label="Navigation mobile">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <a href={site.cv} download>
              CV (PDF)
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
