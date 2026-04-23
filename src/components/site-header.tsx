import Link from "next/link";

const navLinks = [
  {
    href: "/capaciteit-calculator",
    label: "Calculator",
  },
  { href: "/koopgids", label: "Koopgids" },
  { href: "/reviews", label: "Reviews" },
  { href: "/vergelijk", label: "Vergelijk" },
  { href: "/categorie", label: "Per ruimte" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link
          href="/"
          className="text-base font-semibold tracking-tight text-slate-900 md:text-lg"
        >
          Luchtontvochtiger Gids Belgie
        </Link>
        <nav className="flex flex-wrap justify-end gap-3 text-sm text-slate-700">
          {navLinks.map((navLink) => (
            <Link
              key={navLink.href}
              href={navLink.href}
              className="rounded-md px-2 py-1 hover:bg-slate-100"
            >
              {navLink.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

