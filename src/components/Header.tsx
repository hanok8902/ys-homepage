import Link from "next/link";
import { nav, site } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-blue-600 font-bold text-white">
            연
          </span>
          <span className="text-lg font-bold text-stone-800">{site.shortName}</span>
        </Link>
        <nav className="hidden gap-6 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-stone-600 hover:text-blue-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href={`tel:${site.phone.replace(/-/g, "")}`}
          className="hidden rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 sm:inline-block"
        >
          {site.phone}
        </a>
      </div>
      <nav className="flex gap-1 overflow-x-auto border-t border-stone-100 px-2 py-1 md:hidden">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap rounded px-3 py-1.5 text-sm text-stone-600 hover:bg-stone-100"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
