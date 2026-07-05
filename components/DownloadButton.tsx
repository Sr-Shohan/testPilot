"use client";

import { useState } from "react";

interface DownloadButtonProps {
  slug: string;
  className?: string;
}

/**
 * Downloads a skill's SKILL.md with a sensible filename ("<slug>-SKILL.md").
 * Tries the pre-copied static file first, then falls back to the API route.
 */
export default function DownloadButton({
  slug,
  className = "btn btn-primary",
}: DownloadButtonProps) {
  const [state, setState] = useState<"idle" | "working" | "done" | "error">(
    "idle",
  );

  async function handleDownload() {
    setState("working");
    const filename = `${slug}-SKILL.md`;
    try {
      let res = await fetch(`/skills/${slug}/SKILL.md`, { cache: "no-store" });
      if (!res.ok) {
        // Fallback to the API route.
        res = await fetch(`/api/skills/${slug}/download`, { cache: "no-store" });
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);

      setState("done");
      window.setTimeout(() => setState("idle"), 2000);
    } catch {
      setState("error");
      window.setTimeout(() => setState("idle"), 2500);
    }
  }

  const label =
    state === "working"
      ? "Downloading…"
      : state === "done"
        ? "Downloaded!"
        : state === "error"
          ? "Download failed"
          : "Download SKILL.md";

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={state === "working"}
      className={className}
    >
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
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
      {label}
    </button>
  );
}
