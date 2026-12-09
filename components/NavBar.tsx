"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/map", label: "Map" },
  { href: "/checklist", label: "Checklist" },
  { href: "/completionist", label: "Completionist" },
];

const NavBar = () => {
  const pathname = usePathname();

  // Home only matches "/" exactly; the others also match their sub-pages (e.g. /completionist/grubs).
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="border-b border-zinc-800">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight">
          VoidTracker
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={isActive(link.href) ? "text-zinc-100" : "text-zinc-500 hover:text-zinc-300"}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
