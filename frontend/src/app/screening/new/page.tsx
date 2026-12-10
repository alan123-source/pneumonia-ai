import Link from "next/link";

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function NewScreeningPage() {
  return (
    <div className="mx-auto max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/dashboard"
          className="text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          ← Back to Dashboard
        </Link>

        <div className="mt-5">
          <Badge variant="info">New Screening</Badge>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
            Start a Chest X-ray Screening
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Upload a chest X-ray image and use CXR-AI to generate an
            AI-assisted screening result with confidence and explainable
            visual information.
          </p>
        </div>
      </div>

      {/* What CXR-AI checks */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          What does CXR-AI screen for?
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          The current screening system analyzes chest X-ray images for the
          following categories:
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-sm font-semibold text-blue-700">
              TB
            </div>

            <h3 className="mt-4 font-semibold text-slate-900">
              Tuberculosis
            </h3>

            <p className="mt-1 text-sm leading-5 text-slate-500">
              AI-assisted screening for patterns associated with tuberculosis.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-sm font-semibold text-amber-700">
              PN
            </div>

            <h3 className="mt-4 font-semibold text-slate-900">
              Pneumonia
            </h3>

            <p className="mt-1 text-sm leading-5 text-slate-500">
              AI-assisted screening for patterns associated with pneumonia.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-sm font-semibold text-green-700">
              ✓
            </div>

            <h3 className="mt-4 font-semibold text-slate-900">
              Normal
            </h3>

            <p className="mt-1 text-sm leading-5 text-slate-500">
              Identifies X-rays that do not show the target screening patterns.
            </p>
          </div>
        </div>
      </Card>

      {/* How it works */}
      <Card className="mt-6 p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          How the screening works
        </h2>

        <div className="mt-6 space-y-6">
          <div className="flex gap-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
              1
            </div>

            <div>
              <h3 className="font-medium text-slate-900">
                Upload your X-ray
              </h3>

              <p className="mt-1 text-sm leading-6 text-slate-500">
                Provide a clear chest X-ray image in a supported format.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
              2
            </div>

            <div>
              <h3 className="font-medium text-slate-900">
                AI analyzes the image
              </h3>

              <p className="mt-1 text-sm leading-6 text-slate-500">
                The trained model analyzes the image and produces a screening
                prediction with confidence information.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
              3
            </div>

            <div>
              <h3 className="font-medium text-slate-900">
                Understand the result
              </h3>

              <p className="mt-1 text-sm leading-6 text-slate-500">
                Review the prediction, visual explanation, and available
                severity information.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Important notice */}
      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
        <p className="text-sm font-semibold text-amber-900">
          Important
        </p>

        <p className="mt-1 text-sm leading-6 text-amber-800">
          CXR-AI is an AI-assisted screening and research system. Its results
          are not a definitive medical diagnosis and should not replace
          evaluation by a qualified healthcare professional.
        </p>
      </div>

      {/* Action */}
      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link href="/dashboard">
          <Button variant="outline" className="w-full sm:w-auto">
            Cancel
          </Button>
        </Link>

        <Link href="/screening/upload">
          <Button size="lg" className="w-full sm:w-auto">
            Continue to Upload →
          </Button>
        </Link>
      </div>
    </div>
  );
}