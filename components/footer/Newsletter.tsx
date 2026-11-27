"use client";

import { useState, type FormEvent } from "react";
import { studio } from "@/lib/site";

export function Newsletter() {
  const [email, setEmail] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();
    if (!value) return;
    window.location.href = `mailto:${studio.email}?subject=${encodeURIComponent("Newsletter")}&body=${encodeURIComponent(value)}`;
  };

  return (
    <form onSubmit={submit} className="mt-5 flex h-12 items-center rounded-full border border-white/15 bg-black/35 pl-4 pr-1">
      <label htmlFor="footer-email" className="sr-only">
        Email
      </label>
      <input
        id="footer-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Enter your email"
        className="h-full w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[#04110c] transition-transform duration-300 hover:scale-105"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M3 7h8M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </form>
  );
}
