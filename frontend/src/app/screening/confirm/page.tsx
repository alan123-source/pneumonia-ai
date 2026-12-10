import Link from "next/link";

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function ScreeningConfirmPage() {
  return (
    <div className="mx-auto max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/screening/upload"
          className="text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          ← Back to Upload
        </Link>

        <div className="mt-5">
          <Badge variant="info">Step 2 of 4</Badge>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
            Confirm Your X-ray
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Review the uploaded image before starting the AI-assisted
            screening.
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs font-medium">
          <span className="text-blue-600">1. Upload</span>
          <span className="text-blue-600">2. Confirm</span>
          <span className="text-slate-400">3. Analyze</span>
          <span className="text-slate-400">4. Result</span>
        </div>

        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full w-1/2 rounded-full bg-blue-600" />
        </div>
      </div>

      {/* X-ray preview */}
      <Card className="overflow-hidden">
        <div className="border-b border-slate-200 px-6 py-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Uploaded X-ray
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Please make sure the image is clear and suitable for
                screening.
              </p>
            </div>

            <Badge variant="success">Ready</Badge>
          </div>
        </div>

        {/* Mock X-ray preview */}
        <div className="flex min-h-[420px] items-center justify-center bg-slate-950 p-8">
          <div className="relative h-[360px] w-[280px] overflow-hidden rounded-lg bg-slate-800 shadow-xl">
            <div className="absolute inset-8 rounded-[50%] border-2 border-slate-500/40" />

            <div className="absolute left-1/2 top-1/2 h-[280px] w-[100px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-slate-600/30 blur-xl" />

            <div className="absolute left-[65px] top-[55px] h-[240px] w-[55px] rounded-[50%] bg-slate-300/20 blur-md" />

            <div className="absolute right-[65px] top-[55px] h-[240px] w-[55px] rounded-[50%] bg-slate-300/20 blur-md" />

            <div className="absolute left-1/2 top-10 h-[290px] w-1 -translate-x-1/2 bg-slate-400/20" />

            <div className="absolute left-1/2 top-5 h-8 w-20 -translate-x-1/2 rounded-b-full border-b-2 border-slate-400/20" />
          </div>
        </div>

        {/* File information */}
        <div className="grid gap-4 border-t border-slate-200 bg-slate-50 p-6 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Filename
            </p>

            <p className="mt-1 truncate text-sm font-medium text-slate-900">
              chest-xray.png
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              File Size
            </p>

            <p className="mt-1 text-sm font-medium text-slate-900">
              2.4 MB
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Format
            </p>

            <p className="mt-1 text-sm font-medium text-slate-900">
              PNG
            </p>
          </div>
        </div>
      </Card>

      {/* Confirmation notice */}
      <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-5">
        <p className="text-sm font-semibold text-blue-900">
          Ready for analysis
        </p>

        <p className="mt-1 text-sm leading-6 text-blue-800">
          The image will be processed by the CXR-AI screening model. The
          system will generate a screening prediction and confidence
          information, followed by an explainable visual analysis.
        </p>
      </div>

      {/* Disclaimer */}
      <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-5">
        <p className="text-sm font-semibold text-amber-900">
          Before you continue
        </p>

        <p className="mt-1 text-sm leading-6 text-amber-800">
          CXR-AI provides AI-assisted screening information and is not a
          definitive medical diagnosis. Results should be interpreted by a
          qualified healthcare professional.
        </p>
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link href="/screening/upload">
          <Button variant="outline" className="w-full sm:w-auto">
            Replace Image
          </Button>
        </Link>

        <Link href="/screening/analyzing">
          <Button size="lg" className="w-full sm:w-auto">
            Start AI Analysis →
          </Button>
        </Link>
      </div>
    </div>
  );
}