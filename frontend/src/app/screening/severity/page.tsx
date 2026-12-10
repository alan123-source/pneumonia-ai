
import Link from "next/link";

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function SeverityPage() {
  const severity = {
    category: "Moderate",
    score: 58,
  };

  return (
    <div className="mx-auto max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/screening/explainability"
          className="text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          ← Back to Explainability
        </Link>

        <div className="mt-5">
          <Badge variant="info">Experimental Assessment</Badge>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
            Severity Assessment
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Explore the experimental severity assessment interface and
            understand how severity information may be presented.
          </p>
        </div>
      </div>

      {/* Demo notice */}
      <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm font-semibold text-amber-900">
          Demonstration Only
        </p>

        <p className="mt-1 text-sm leading-6 text-amber-800">
          The severity category and score on this page are illustrative
          mock values. No actual severity assessment has been performed.
          This interface is not validated for clinical use.
        </p>
      </div>

      {/* Severity result */}
      <Card className="overflow-hidden">
        <div className="border-b border-slate-200 p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Illustrative Severity Category
              </p>

              <h2 className="mt-2 text-3xl font-semibold text-amber-600">
                {severity.category}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Mock assessment output
              </p>
            </div>

            <Badge variant="warning">
              Experimental
            </Badge>
          </div>
        </div>

        <div className="bg-slate-50 p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-600">
              Illustrative Severity Score
            </p>

            <p className="text-2xl font-semibold text-slate-900">
              {severity.score}/100
            </p>
          </div>

          <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-amber-500"
              style={{ width: `${severity.score}%` }}
            />
          </div>

          <div className="mt-2 flex justify-between text-xs text-slate-400">
            <span>0</span>
            <span>100</span>
          </div>

          <p className="mt-4 text-xs leading-5 text-slate-500">
            This score is an interface placeholder. It is not a validated
            measure of disease severity, lung damage, or clinical urgency.
          </p>
        </div>
      </Card>

      {/* Severity scale */}
      <Card className="mt-6 p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Illustrative Severity Scale
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          The following categories demonstrate how a future experimental
          scoring system could be displayed. These are not validated
          clinical thresholds.
        </p>

        <div className="mt-5 space-y-4">
          <div className="flex items-center gap-4 rounded-xl border border-slate-200 p-4">
            <div className="h-10 w-2 rounded-full bg-green-500" />

            <div className="flex-1">
              <p className="font-medium text-slate-900">
                Low
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Illustrative lower score range
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-amber-300 bg-amber-50/50 p-4">
            <div className="h-10 w-2 rounded-full bg-amber-500" />

            <div className="flex-1">
              <p className="font-medium text-slate-900">
                Moderate
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Illustrative middle score range
              </p>
            </div>

            <Badge variant="warning">
              Mock Category
            </Badge>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-slate-200 p-4">
            <div className="h-10 w-2 rounded-full bg-red-500" />

            <div className="flex-1">
              <p className="font-medium text-slate-900">
                High
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Illustrative higher score range
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Plain-language explanation */}
      <Card className="mt-6 p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Understanding the Assessment
        </h2>

        <div className="mt-4 rounded-xl bg-slate-50 p-5">
          <p className="text-sm leading-7 text-slate-700">
            In this demonstration, the interface displays a mock severity
            category and score to show how experimental assessment
            information could be presented to a user.
          </p>

          <p className="mt-3 text-sm leading-7 text-slate-700">
            A future model would need to be developed and evaluated using
            appropriate data and validated against clinically meaningful
            reference standards before its severity output could be
            interpreted for medical purposes.
          </p>
        </div>
      </Card>

      {/* Limitations */}
      <Card className="mt-6 border-amber-200 p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Limitations and Safety
        </h2>

        <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
          <li className="flex gap-3">
            <span className="font-semibold text-amber-600">•</span>
            The displayed score is not derived from the uploaded X-ray.
          </li>

          <li className="flex gap-3">
            <span className="font-semibold text-amber-600">•</span>
            Severity cannot be determined reliably from this mock interface.
          </li>

          <li className="flex gap-3">
            <span className="font-semibold text-amber-600">•</span>
            The assessment must not be used to determine treatment,
            urgency, or clinical decisions.
          </li>
        </ul>
      </Card>

      {/* Medical disclaimer */}
      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
        <p className="text-sm font-semibold text-amber-900">
          Medical Disclaimer
        </p>

        <p className="mt-1 text-sm leading-6 text-amber-800">
          CXR-AI is an AI-assisted screening and research project.
          Its experimental severity interface is not a substitute for
          clinical evaluation by a qualified healthcare professional.
        </p>
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link href="/screening/result">
          <Button variant="outline" className="w-full sm:w-auto">
            Back to Result
          </Button>
        </Link>

        <Link href="/screening/report">
          <Button size="lg" className="w-full sm:w-auto">
            Continue to Report →
          </Button>
        </Link>
      </div>
    </div>
  );
}