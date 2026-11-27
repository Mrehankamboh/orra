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
    <form onSubmit={submit} className="relative mt-5">
      <label htmlFor="footer-email" className="sr-only">
        Email
      </label>
      <input
        id="footer-email"
        type="email"
        required
        autoComplete="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Enter your email"
        className="h-12 w-full rounded-full border-2 border-white/15 bg-black/40 px-5 pr-14 text-sm text-white outline-none transition-colors duration-200 placeholder:text-white/40 focus:border-[#00f5a0] focus:outline-none focus-visible:outline-none"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-[#04110c] transition-transform duration-300 hover:scale-105"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M3 7h8M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </form>
  );
}
