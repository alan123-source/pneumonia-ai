import Link from "next/link";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

export default function VerificationRejectedPage() {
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

      {/* Content */}
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-6 py-12">
        <Card className="w-full max-w-lg p-8 sm:p-10">
          {/* Status */}
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-sm font-semibold text-red-600">
                !
              </div>
            </div>

            <Badge variant="danger" className="mt-6">
              Verification Rejected
            </Badge>

            <h1 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Your verification could not be approved
            </h1>

            <p className="mt-4 text-sm leading-6 text-slate-500">
              An administrator reviewed your verification request and was
              unable to approve it at this time.
            </p>
          </div>

          {/* Rejection reason */}
          <div className="mt-8 rounded-xl border border-red-100 bg-red-50 p-5">
            <p className="text-sm font-semibold text-red-900">
              Reason provided by administrator
            </p>

            <p className="mt-2 text-sm leading-6 text-red-800">
              The uploaded professional credential could not be verified.
              Please provide a clearer or valid credential document and
              resubmit your verification request.
            </p>
          </div>

          {/* Next steps */}
          <div className="mt-6">
            <h2 className="text-sm font-semibold text-slate-900">
              What you can do
            </h2>

            <div className="mt-4 space-y-3">
              <div className="flex gap-3">
                <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-600">
                  1
                </div>

                <p className="text-sm leading-6 text-slate-600">
                  Review your professional information.
                </p>
              </div>

              <div className="flex gap-3">
                <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-600">
                  2
                </div>

                <p className="text-sm leading-6 text-slate-600">
                  Upload a valid and readable credential document.
                </p>
              </div>

              <div className="flex gap-3">
                <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-600">
                  3
                </div>

                <p className="text-sm leading-6 text-slate-600">
                  Submit your verification request again.
                </p>
              </div>
            </div>
          </div>

          {/* Action */}
          <div className="mt-8">
            <Link href="/register/practitioner" className="block">
              <Button className="w-full" size="lg">
                Update & Resubmit
              </Button>
            </Link>

            <Link href="/" className="mt-3 block">
              <Button variant="outline" className="w-full">
                Back to Home
              </Button>
            </Link>
          </div>

          <p className="mt-6 text-center text-xs leading-5 text-slate-400">
            If you believe this decision was made in error, please contact the
            system administrator.
          </p>
        </Card>
      </div>
    </main>
  );
}