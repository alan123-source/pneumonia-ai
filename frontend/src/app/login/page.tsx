import Link from "next/link";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Left side */}
        <section className="hidden bg-slate-950 px-12 py-12 text-white lg:flex lg:flex-col lg:justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold">
              C
            </div>

            <span className="text-lg font-semibold">
              CXR-AI
            </span>
          </Link>

          <div className="max-w-md">
            <p className="text-sm font-medium text-blue-400">
              AI-ASSISTED CHEST X-RAY SCREENING
            </p>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight">
              Understand your screening results with explainable AI.
            </h1>

            <p className="mt-5 text-base leading-7 text-slate-400">
              Access your screening history, AI-assisted results, visual
              explanations, and reports from one place.
            </p>
          </div>

          <p className="text-xs text-slate-500">
            AI-assisted screening tool. Not a replacement for professional
            medical diagnosis.
          </p>
        </section>

        {/* Right side */}
        <section className="flex items-center justify-center px-6 py-12 sm:px-10">
          <div className="w-full max-w-md">
            {/* Mobile logo */}
            <Link
              href="/"
              className="mb-10 flex items-center gap-2 lg:hidden"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
                C
              </div>

              <span className="text-lg font-semibold text-slate-900">
                CXR-AI
              </span>
            </Link>

            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
                Welcome back
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Sign in to continue to your CXR-AI account.
              </p>
            </div>

            <form className="mt-8 space-y-5">
              <Input
                id="email"
                label="Email Address"
                type="email"
                placeholder="you@example.com"
              />

              <Input
                id="password"
                label="Password"
                type="password"
                placeholder="Enter your password"
              />

              <Button type="submit" size="lg" className="w-full">
                Sign In
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              Don't have an account?{" "}
              <Link
                href="/register"
                className="font-medium text-blue-600 hover:text-blue-700"
              >
                Create one
              </Link>
            </p>

            <p className="mt-8 text-center text-xs leading-5 text-slate-400">
              By continuing, you acknowledge that CXR-AI provides
              AI-assisted screening and does not replace professional medical
              diagnosis.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}