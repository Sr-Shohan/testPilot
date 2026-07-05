"use client";

import { useEffect, useRef, useState } from "react";
import CopyButton from "./CopyButton";
import ComingSoonBadge from "./ComingSoonBadge";

const COMMAND = "npx testpilot add playwright-e2e";
const OUTPUT_LINES = [
  "✔ Resolved skill playwright-e2e@1.0.0",
  "✔ Detected agent: cursor",
  "✔ Wrote .cursor/skills/playwright-e2e/SKILL.md",
  "✔ Skill installed. Your agent is ready to write Playwright tests.",
];

export default function TerminalDemo() {
  const [typed, setTyped] = useState("");
  const [showOutput, setShowOutput] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          started.current = true;
          runAnimation();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function runAnimation() {
    let i = 0;
    const typeTimer = window.setInterval(() => {
      i += 1;
      setTyped(COMMAND.slice(0, i));
      if (i >= COMMAND.length) {
        window.clearInterval(typeTimer);
        window.setTimeout(() => setShowOutput(true), 400);
      }
    }, 55);
  }

  useEffect(() => {
    if (!showOutput) return;
    if (visibleLines >= OUTPUT_LINES.length) return;
    const t = window.setTimeout(
      () => setVisibleLines((n) => n + 1),
      450,
    );
    return () => window.clearTimeout(t);
  }, [showOutput, visibleLines]);

  return (
    <div ref={containerRef} className="card overflow-hidden">
      <div className="flex items-center gap-2 border-b border-border bg-bg-elevated px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-500/80" />
        <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
        <span className="h-3 w-3 rounded-full bg-green-500/80" />
        <span className="ml-2 font-mono text-xs text-muted-soft">
          zsh — testpilot
        </span>
        <div className="ml-auto flex items-center gap-2">
          <ComingSoonBadge align="right" />
          <CopyButton
            text={COMMAND}
            label="Copy"
            className="btn !px-2 !py-1 text-xs text-muted hover:text-white"
            showIcon={false}
          />
        </div>
      </div>

      <div className="min-h-[190px] p-4 font-mono text-sm leading-6">
        <div className="flex items-start gap-2">
          <span className="select-none text-accent">$</span>
          <span className="text-zinc-200">
            {typed}
            {typed.length < COMMAND.length && (
              <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-accent" />
            )}
          </span>
        </div>

        <div className="mt-2 space-y-1">
          {OUTPUT_LINES.slice(0, visibleLines).map((line) => (
            <div
              key={line}
              className="animate-fade-up text-emerald-400/90"
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
