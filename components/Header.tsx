import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const GITHUB_URL = "https://github.com/your-org/testpilot";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-bg/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-mono font-semibold"
          aria-label="TestPilot home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-black">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 2 11 13" />
              <path d="M22 2 15 22l-4-9-9-4 20-7z" />
            </svg>
          </span>
          <span className="text-white">
            Test<span className="text-accent">Pilot</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <Link
            href="/skills"
            className="rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:text-white"
          >
            Browse
          </Link>
          <Link
            href="/#categories"
            className="rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:text-white"
          >
            Categories
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:text-white"
          >
            GitHub
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/skills" className="btn btn-primary hidden sm:inline-flex">
            Browse Skills
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
