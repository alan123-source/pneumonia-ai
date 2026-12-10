
import Link from "next/link";

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function ScreeningResultPage() {
  const result = {
    category: "Pneumonia",
    confidence: 91,
    screeningId: "CXR-1025",
    date: "September 29, 2026",
  };

  return (
    <div className="mx-auto max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/screening/analyzing"
          className="text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          ← Back to Analysis
        </Link>

        <div className="mt-5">
          <Badge variant="info">Step 4 of 4</Badge>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
            Screening Result
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Review the AI-assisted screening output and available
            explanation.
          </p>
        </div>
      </div>

      {/* Demo notice */}
      <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm font-semibold text-amber-900">
          Demonstration Result
        </p>
        <p className="mt-1 text-sm leading-6 text-amber-800">
          This is a mock result for frontend development. It is not generated
          by a trained model and must not be used for medical decisions.
        </p>
      </div>

      {/* Main result */}
      <Card className="overflow-hidden">
        <div className="border-b border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Predicted Category
              </p>

              <h2 className="mt-2 text-3xl font-semibold text-amber-700">
                {result.category}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                AI-assisted screening classification
              </p>
            </div>

            <Badge variant="warning">Review Recommended</Badge>
          </div>
        </div>

        <div className="bg-slate-50 p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-600">
              Model Confidence
            </p>

            <p className="text-2xl font-semibold text-slate-900">
              {result.confidence}%
            </p>
          </div>

          <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-amber-500"
              style={{ width: `${result.confidence}%` }}
            />
          </div>

          <p className="mt-3 text-xs leading-5 text-slate-500">
            Confidence represents the model's output score. It does not
            indicate diagnostic certainty or the probability that a patient
            has a disease.
          </p>
        </div>
      </Card>

      {/* Result summary */}
      <Card className="mt-6 p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Result Summary
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          In this demonstration, the sample model output is classified as
          Pneumonia. A real screening result would need to be interpreted
          alongside clinical information and professional evaluation.
        </p>
      </Card>

      {/* Next steps */}
      <Card className="mt-6 p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Explore Your Result
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Continue to explore the available visual explanation and
          experimental severity information.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Link
            href="/screening/explainability"
            className="rounded-xl border border-slate-200 p-5 transition hover:border-blue-300 hover:bg-blue-50/30"
          >
            <h3 className="font-semibold text-slate-900">
              Explainability
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Explore the visual explanation and understand which image
              regions influenced the model output.
            </p>

            <span className="mt-4 inline-block text-sm font-medium text-blue-600">
              View Explanation →
            </span>
          </Link>

          <Link
            href="/screening/severity"
            className="rounded-xl border border-slate-200 p-5 transition hover:border-blue-300 hover:bg-blue-50/30"
          >
            <h3 className="font-semibold text-slate-900">
              Severity Assessment
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Explore the experimental severity assessment interface.
            </p>

            <span className="mt-4 inline-block text-sm font-medium text-blue-600">
              View Severity →
            </span>
          </Link>
        </div>
      </Card>

      {/* Screening details */}
      <Card className="mt-6 p-6">
        <h2 className="text-base font-semibold text-slate-900">
          Screening Details
        </h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Screening ID
            </p>
            <p className="mt-1 text-sm font-medium text-slate-900">
              {result.screeningId}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Date
            </p>
            <p className="mt-1 text-sm font-medium text-slate-900">
              {result.date}
            </p>
          </div>
        </div>
      </Card>

      {/* Disclaimer */}
      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
        <p className="text-sm font-semibold text-amber-900">
          Important Medical Disclaimer
        </p>

        <p className="mt-1 text-sm leading-6 text-amber-800">
          CXR-AI is an AI-assisted screening and research system, not a
          definitive diagnostic tool. Consult a qualified healthcare
          professional for medical evaluation and decisions.
        </p>
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Link href="/history">
          <Button variant="outline" className="w-full sm:w-auto">
            View History
          </Button>
        </Link>

        <Link href="/screening/report">
          <Button size="lg" className="w-full sm:w-auto">
            View Screening Report →
          </Button>
        </Link>
      </div>
    </div>
  );
}