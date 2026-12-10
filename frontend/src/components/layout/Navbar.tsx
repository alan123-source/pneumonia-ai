"use client";

import Link from "next/link";
import Button from "@/components/ui/Button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
            C
          </div>

          <span className="text-lg font-semibold tracking-tight text-slate-900">
            CXR-AI
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/#features"
            className="text-sm text-slate-600 transition hover:text-slate-900"
          >
            Features
          </Link>

          <Link
            href="/#how-it-works"
            className="text-sm text-slate-600 transition hover:text-slate-900"
          >
            How It Works
          </Link>

          <Link
            href="/#about"
            className="text-sm text-slate-600 transition hover:text-slate-900"
          >
            About
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden text-sm font-medium text-slate-600 transition hover:text-slate-900 sm:block"
          >
            Sign In
          </Link>

          <Link href="/register">
            <Button size="sm">Get Started</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}