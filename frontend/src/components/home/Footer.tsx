import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 text-white"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold">
                C
              </div>

              <span className="font-semibold">
                CXR-AI
              </span>
            </Link>

            <p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">
              AI-assisted chest X-ray screening with explainable results.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <Link
              href="/#features"
              className="transition hover:text-white"
            >
              Features
            </Link>

            <Link
              href="/#how-it-works"
              className="transition hover:text-white"
            >
              How It Works
            </Link>

            <Link
              href="/login"
              className="transition hover:text-white"
            >
              Sign In
            </Link>

            <Link
              href="/register"
              className="transition hover:text-white"
            >
              Register
            </Link>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} CXR-AI. AI-assisted screening
            research project.
          </p>
        </div>
      </div>
    </footer>
  );
}