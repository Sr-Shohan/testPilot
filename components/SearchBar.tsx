"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface SearchBarProps {
  /** Controlled value. When provided (with onChange), acts as a filter input. */
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
  className?: string;
}

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search skills, tags, authors…",
  autoFocus = false,
  className = "",
}: SearchBarProps) {
  const router = useRouter();
  const controlled = onChange !== undefined;
  const [internal, setInternal] = useState("");
  const current = controlled ? (value ?? "") : internal;

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const next = e.target.value;
    if (controlled) onChange?.(next);
    else setInternal(next);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!controlled) {
      const q = internal.trim();
      router.push(q ? `/skills?q=${encodeURIComponent(q)}` : "/skills");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className={`group relative flex items-center ${className}`}
    >
      <svg
        className="pointer-events-none absolute left-4 h-5 w-5 text-muted-soft"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <input
        type="search"
        value={current}
        onChange={handleChange}
        placeholder={placeholder}
        autoFocus={autoFocus}
        aria-label="Search skills"
        className="w-full rounded-xl border border-border bg-bg-card py-3.5 pl-12 pr-28 text-[15px] text-zinc-100 placeholder:text-muted-soft transition-colors focus:border-accent/60"
      />
      {!controlled && (
        <button
          type="submit"
          className="btn btn-primary absolute right-2 !py-2"
        >
          Search
        </button>
      )}
    </form>
  );
}
