import Link from "next/link";
import { ALL_CATEGORIES } from "@/lib/skills";
import { categorySlug } from "@/lib/ui";

const GITHUB_URL = "https://github.com/your-org/testpilot";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-bg-soft">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-mono font-semibold">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent text-black">
              <svg
                width="15"
                height="15"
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
          </div>
          <p className="mt-3 max-w-xs text-sm text-muted">
            Expert QA automation skills for AI coding agents. Browse, download,
            and install testing skills in seconds.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Browse</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <Link href="/skills" className="hover:text-accent">
                All skills
              </Link>
            </li>
            <li>
              <Link href="/skills?sort=installs" className="hover:text-accent">
                Most installed
              </Link>
            </li>
            <li>
              <Link href="/skills?sort=newest" className="hover:text-accent">
                Newest
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Categories</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {ALL_CATEGORIES.slice(0, 5).map((c) => (
              <li key={c}>
                <Link
                  href={`/categories/${categorySlug(c)}`}
                  className="hover:text-accent"
                >
                  {c}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Project</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-accent"
              >
                GitHub
              </a>
            </li>
            <li>
              <Link href="/skills" className="hover:text-accent">
                Get started
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-xs text-muted-soft sm:flex-row">
          <p>© {new Date().getFullYear()} TestPilot. Built for AI coding agents.</p>
          <p className="font-mono">Deployed on Vercel · MIT License</p>
        </div>
      </div>
    </footer>
  );
}
