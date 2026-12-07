import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/map", label: "Map" },
  { href: "/checklist", label: "Checklist" },
  { href: "/completionist", label: "Completionist" },
];

const NavBar = () => {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold text-slate-900">
          VoidTracker
        </Link>
        <nav className="flex items-center gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-semibold text-blue-700 bg-blue-100 px-3 py-1 rounded-full hover:bg-blue-200"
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
