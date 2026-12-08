import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-rose-100 bg-[#fbf8f6]">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 text-sm text-stone-600 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} SeatingChart</p>
        <nav
          className="flex flex-wrap gap-x-6 gap-y-2"
          aria-label="Footer navigation"
        >
          <Link className="hover:text-rose-800" href="/about">
            About
          </Link>
          <Link className="hover:text-rose-800" href="/contact">
            Contact
          </Link>
          <Link className="hover:text-rose-800" href="/privacy-policy">
            Privacy Policy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
