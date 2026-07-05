import Link from "next/link";
import SearchBar from "./SearchBar";
import TerminalDemo from "./TerminalDemo";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, rgba(61,220,151,0.10), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(70% 60% at 50% 0%, black, transparent 75%)",
        }}
      />

      <div className="container-page grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div className="animate-fade-up">
          <span className="badge border-accent/30 bg-accent/10 text-accent">
            <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
            Open QA skills directory
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            QA Skills for{" "}
            <span className="text-accent">AI Coding Agents</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg text-muted">
            Browse expert testing skills for Cursor, Claude Code, Copilot, and
            more. Drop a battle-tested <code className="font-mono text-accent">SKILL.md</code>{" "}
            into your agent and ship better tests today.
          </p>

          <div className="mt-8 max-w-xl">
            <SearchBar autoFocus={false} />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/skills" className="btn btn-primary">
              Browse Skills
            </Link>
            <Link href="#get-started" className="btn btn-secondary">
              Get Started
            </Link>
          </div>
        </div>

        <div className="animate-fade-up lg:pl-6">
          <TerminalDemo />
          <p className="mt-3 text-center font-mono text-xs text-muted-soft">
            Install any skill with a single command · CLI coming soon
          </p>
        </div>
      </div>
    </section>
  );
}
