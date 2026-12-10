import Link from "next/link";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

export default function PractitionerVerificationPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
              C
            </div>

            <span className="text-lg font-semibold text-slate-900">
              CXR-AI
            </span>
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-12 lg:px-8">
        {/* Heading */}
        <div className="text-center">
          <Badge variant="info">Step 2 of 2</Badge>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">
            Review your verification details
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500">
            Please review the information and credential document you
            submitted before sending your practitioner verification request.
          </p>
        </div>

        {/* Professional information */}
        <Card className="mt-10 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Professional Information
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Information submitted during registration.
              </p>
            </div>

            <Link
              href="/register/practitioner"
              className="text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              Edit
            </Link>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Full Name
              </p>

              <p className="mt-1 text-sm font-medium text-slate-900">
                Alan Paul John
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Email Address
              </p>

              <p className="mt-1 text-sm font-medium text-slate-900">
                practitioner@example.com
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Profession
              </p>

              <p className="mt-1 text-sm font-medium text-slate-900">
                Medical Doctor
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Registration Number
              </p>

              <p className="mt-1 text-sm font-medium text-slate-900">
                MED-123456
              </p>
            </div>

            <div className="sm:col-span-2">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Issuing Authority
              </p>

              <p className="mt-1 text-sm font-medium text-slate-900">
                Medical Registration Authority
              </p>
            </div>
          </div>
        </Card>

        {/* Credential document */}
        <Card className="mt-6 p-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Professional Credential
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Credential document submitted for administrator verification.
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-semibold text-blue-600">
                PDF
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-slate-900">
                  medical-license.pdf
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  2.4 MB
                </p>
              </div>
            </div>

            <Badge variant="success">Uploaded</Badge>
          </div>
        </Card>

        {/* Notice */}
        <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <p className="text-sm font-medium text-blue-900">
            What happens next?
          </p>

          <p className="mt-1 text-sm leading-6 text-blue-800">
            Your professional information and credential will be reviewed by
            an administrator. You will receive access to practitioner
            features after your verification request is approved.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Link href="/register/practitioner">
            <Button variant="outline" className="w-full sm:w-auto">
              Go Back
            </Button>
          </Link>

          <Link href="/practitioner/verification/pending">
            <Button size="lg" className="w-full sm:w-auto">
              Submit for Verification
            </Button>
          </Link>
        </div>

        <p className="mt-6 text-center text-xs leading-5 text-slate-400">
          By submitting, you confirm that the information and credential
          document provided are accurate.
        </p>
      </div>
    </main>
  );
}