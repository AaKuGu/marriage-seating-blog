import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-rose-100/80 bg-white">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8"
        aria-label="Main navigation"
      >
        <Link
          className="font-serif text-2xl tracking-tight text-stone-800"
          href="/"
        >
          SeatingChart
        </Link>
        <div className="flex items-center gap-5 text-sm font-medium text-stone-600 sm:gap-8">
          <Link
            className="transition-colors hover:text-rose-800"
            href="/guides"
          >
            Guides
          </Link>
          <Link
            className="rounded-full bg-rose-800 px-4 py-2.5 text-white transition-colors hover:bg-rose-900"
            href="/free-template"
          >
            Free Template
          </Link>
        </div>
      </nav>
    </header>
  );
}
