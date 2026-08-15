"use client";

import Link from "next/link";

export function Navbar() {
  return (
    <nav className="border-b border-border bg-background">
      <div className="mx-auto flex h-12 max-w-4xl items-center px-6">
        <Link
          href="/"
          className="text-sm font-medium tracking-tight text-foreground"
        >
          commonappessays
        </Link>
      </div>
    </nav>
  );
}
