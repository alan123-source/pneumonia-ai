import Link from "next/link";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

export default function VerificationPendingPage() {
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
        <Card className="w-full max-w-lg p-8 text-center sm:p-10">
          {/* Status icon */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-50">
            <div className="h-7 w-7 rounded-full border-4 border-amber-500 border-t-transparent" />
          </div>

          <Badge variant="warning" className="mt-6">
            Verification Pending
          </Badge>

          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Your verification request has been submitted
          </h1>

          <p className="mt-4 text-sm leading-6 text-slate-500">
            Your professional information and credential document have been
            submitted successfully. An administrator will review your
            credentials before practitioner access is granted.
          </p>

          {/* Status */}
          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5 text-left">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">
                Verification Status
              </span>

              <Badge variant="warning">Pending</Badge>
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full w-1/2 rounded-full bg-amber-500" />
            </div>

            <p className="mt-3 text-xs leading-5 text-slate-500">
              Your request is waiting for administrator review.
            </p>
          </div>

          {/* What happens next */}
          <div className="mt-6 text-left">
            <h2 className="text-sm font-semibold text-slate-900">
              What happens next?
            </h2>

            <div className="mt-4 space-y-3">
              <div className="flex gap-3">
                <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-600">
                  1
                </div>

                <p className="text-sm leading-6 text-slate-600">
                  An administrator reviews your professional information and
                  credential.
                </p>
              </div>

              <div className="flex gap-3">
                <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-600">
                  2
                </div>

                <p className="text-sm leading-6 text-slate-600">
                  Your verification request is approved or rejected.
                </p>
              </div>

              <div className="flex gap-3">
                <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-600">
                  3
                </div>

                <p className="text-sm leading-6 text-slate-600">
                  If approved, practitioner review features become available
                  to your account.
                </p>
              </div>
            </div>
          </div>

          <Link href="/" className="mt-8 block">
            <Button variant="outline" className="w-full">
              Back to Home
            </Button>
          </Link>

          <p className="mt-6 text-xs leading-5 text-slate-400">
            Verification status will be updated once an administrator
            completes the review.
          </p>
        </Card>
      </div>
    </main>
  );
}