import Link from "next/link";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import FileUpload from "@/components/ui/FileUpload";

export default function PractitionerRegistrationPage() {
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
              MEDICAL PRACTITIONER
            </p>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight">
              Join CXR-AI as a verified practitioner.
            </h1>

            <p className="mt-5 text-base leading-7 text-slate-400">
              Practitioner accounts require professional verification before
              access to clinical review features is granted.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex gap-3">
                <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-500" />

                <p className="text-sm leading-6 text-slate-400">
                  Provide your professional information.
                </p>
              </div>

              <div className="flex gap-3">
                <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-500" />

                <p className="text-sm leading-6 text-slate-400">
                  Submit your professional credential for verification.
                </p>
              </div>

              <div className="flex gap-3">
                <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-500" />

                <p className="text-sm leading-6 text-slate-400">
                  Wait for administrator review.
                </p>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500">
            Verification is required before practitioner review access is
            granted.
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

            {/* Heading */}
            <div>
              <p className="text-sm font-medium text-blue-600">
                PRACTITIONER REGISTRATION
              </p>

              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
                Professional information
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Enter your professional details to continue with verification.
              </p>
            </div>

            {/* Form */}
            <form className="mt-8 space-y-5">
              <Input
                id="fullName"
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

              <Select
                id="profession"
                label="Profession"
                options={[
                  {
                    label: "Medical Doctor",
                    value: "medical_doctor",
                  },
                  {
                    label: "Radiologist",
                    value: "radiologist",
                  },
                  {
                    label: "Other Healthcare Professional",
                    value: "other",
                  },
                ]}
              />

              <Input
                id="registrationNumber"
                label="Professional Registration Number"
                type="text"
                placeholder="Enter your registration number"
              />

              <Input
                id="issuingAuthority"
                label="Issuing Authority"
                type="text"
                placeholder="Enter issuing authority"
              />
                <FileUpload />
              <Button type="submit" size="lg" className="w-full">
                Continue to Verification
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
              Your professional information will be reviewed as part of the
              practitioner verification process.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}