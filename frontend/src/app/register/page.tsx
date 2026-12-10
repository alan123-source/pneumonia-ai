import Link from "next/link";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";

export default function RegisterPage() {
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
              GET STARTED WITH CXR-AI
            </p>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight">
              Start your journey with explainable AI screening.
            </h1>

            <p className="mt-5 text-base leading-7 text-slate-400">
              Create an account to access AI-assisted chest X-ray screening,
              explanations, reports, and screening history.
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
                Create your account
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Choose your account type and get started with CXR-AI.
              </p>
            </div>

            <form className="mt-8 space-y-5">
              <Input
                id="name"
                label="Full Name"
                type="text"
                placeholder="Enter your full name"
              />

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
                placeholder="Create a password"
              />

              <Input
                id="confirmPassword"
                label="Confirm Password"
                type="password"
                placeholder="Confirm your password"
              />

              <Select
                id="accountType"
                label="Account Type"
                options={[
                  {
                    label: "Screening User",
                    value: "screening_user",
                  },
                  {
                    label: "Medical Practitioner",
                    value: "practitioner",
                  },
                ]}
              />

              <Button type="submit" size="lg" className="w-full">
                Continue
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-blue-600 hover:text-blue-700"
              >
                Sign in
              </Link>
            </p>

            <p className="mt-8 text-center text-xs leading-5 text-slate-400">
              By creating an account, you acknowledge that CXR-AI provides
              AI-assisted screening and does not replace professional medical
              diagnosis.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}