import Link from "next/link";
import Hero from "@/components/Hero";
import ComingSoonBadge from "@/components/ComingSoonBadge";
import StatsBar from "@/components/StatsBar";
import Leaderboard from "@/components/Leaderboard";
import CategoryGrid from "@/components/CategoryGrid";
import {
  getTopSkills,
  getAllCategoryCards,
  getSiteStats,
  SUPPORTED_AGENTS,
} from "@/lib/skills";

export default function HomePage() {
  const topSkills = getTopSkills(10);
  const categories = getAllCategoryCards();
  const stats = getSiteStats();

  return (
    <>
      <Hero />

      {/* Agent compatibility strip */}
      <section className="border-b border-border bg-bg-soft">
        <div className="container-page py-8">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-soft">
            Works with your favorite AI coding agents
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {SUPPORTED_AGENTS.map((agent) => (
              <span
                key={agent.id}
                className="font-mono text-sm font-medium text-muted transition-colors hover:text-white"
              >
                {agent.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container-page py-14">
        <StatsBar stats={stats} />
      </section>

      {/* Leaderboard */}
      <section className="container-page py-6">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Top skills
            </h2>
            <p className="mt-1 text-sm text-muted">
              The most installed QA skills this month.
            </p>
          </div>
          <Link
            href="/skills"
            className="shrink-0 text-sm font-medium text-accent hover:underline"
          >
            View all →
          </Link>
        </div>
        <Leaderboard skills={topSkills} />
      </section>

      {/* Categories */}
      <section id="categories" className="container-page scroll-mt-20 py-14">
        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Browse by category
          </h2>
          <p className="mt-1 text-sm text-muted">
            Find the right testing skill for the job.
          </p>
        </div>
        <CategoryGrid categories={categories} />
      </section>

      {/* Get started CTA */}
      <section id="get-started" className="container-page scroll-mt-20 pb-20">
        <div className="card relative overflow-hidden p-8 sm:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(50% 80% at 100% 0%, rgba(61,220,151,0.10), transparent 70%)",
            }}
          />
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Give your agent QA superpowers
              </h2>
              <p className="mt-3 max-w-md text-muted">
                Pick a skill, copy the install command, and drop the{" "}
                <code className="font-mono text-accent">SKILL.md</code> into your
                agent. No config, no lock-in — just better tests.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/skills" className="btn btn-primary">
                  Browse Skills
                </Link>
                <a
                  href="https://github.com/your-org/testpilot"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-secondary"
                >
                  Star on GitHub
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-bg-card p-5 font-mono text-sm">
              <div className="flex items-center gap-2">
                <p className="text-muted-soft"># 1. Install a skill</p>
                <ComingSoonBadge align="right" />
              </div>
              <p className="mt-1 text-accent">
                $ npx testpilot add playwright-e2e
              </p>
              <p className="mt-4 text-muted-soft"># 2. Or download it directly</p>
              <p className="mt-1 text-zinc-200">
                curl -O https://testpilot.dev/skills/
                <br />
                playwright-e2e/SKILL.md
              </p>
              <p className="mt-4 text-muted-soft"># 3. Ship better tests ✅</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
