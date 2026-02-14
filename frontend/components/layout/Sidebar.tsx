import Link from "next/link";
import { APP_NAME } from "../../lib/constants";

const links = [
  { href: "/designer", label: "Designer" },
  { href: "/simulate/demo", label: "Simulate" },
  { href: "/library", label: "Library" },
  { href: "/analytics/demo", label: "Analytics" },
  { href: "/examples", label: "Examples" },
];

export function Sidebar() {
  return (
    <aside className="w-56 border-r bg-card text-card-foreground p-4 space-y-4">
      <div className="text-xl font-semibold">{APP_NAME}</div>
      <nav className="space-y-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="block rounded px-3 py-2 hover:bg-muted"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
