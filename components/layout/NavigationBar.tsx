import Link from "next/link";

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center px-10 md:px-16 lg:px-20 py-4 bg-[#0a0a0a] border-b border-[#1e1e1e]">
      <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#8fa8c8]">
        <Link
          href="/home"
          className="hover:text-white transition-colors duration-200"
        >
          Home
        </Link>
        <Link
          href="/movies"
          className="hover:text-white transition-colors duration-200"
        >
          Movies
        </Link>
        <Link
          href="/tv-series"
          className="hover:text-white transition-colors duration-200"
        >
          TV Series
        </Link>
        <Link
          href="/popular"
          className="hover:text-white transition-colors duration-200"
        >
          Most Popular
        </Link>
      </nav>

      {/* Mobile menu */}
      <button
        className="md:hidden text-[#8fa8c8] hover:text-white"
        aria-label="Menu"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>
    </header>
  );
}
