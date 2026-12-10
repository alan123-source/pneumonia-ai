
"use client";

import Link from "next/link";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

export default function ScreeningReportPage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="mx-auto max-w-4xl">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between print:hidden">
        <div>
          <p className="text-sm text-blue-600 font-medium">
            Screening / Report
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
            Screening Report
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Review your screening summary and print or save a copy.
          </p>
        </div>

        <Button onClick={handlePrint}>
          Print / Save as PDF
        </Button>
      </div>

      {/* Report */}
      <Card className="overflow-hidden">
        <div className="border-b border-slate-200 bg-blue-50/50 p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-blue-700">
                CXR-AI
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">
                Chest X-ray Screening Report
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                AI-assisted screening summary
              </p>
            </div>

            <Badge variant="warning">Demo Report</Badge>
          </div>
        </div>

        <div className="space-y-8 p-6 sm:p-8">
          {/* Screening Information */}
          <section>
            <h3 className="mb-4 text-base font-semibold text-slate-900">
              Screening Information
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-slate-500">Screening ID</p>
                <p className="mt-1 font-medium text-slate-900">
                  CXR-1025
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Screening Date</p>
                <p className="mt-1 font-medium text-slate-900">
                  September 29, 2026
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Uploaded File</p>
                <p className="mt-1 font-medium text-slate-900">
                  chest-xray.png
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Analysis Type</p>
                <p className="mt-1 font-medium text-slate-900">
                  AI-assisted chest X-ray screening
                </p>
              </div>
            </div>
          </section>

          <hr className="border-slate-200" />

          {/* AI Results */}
          <section>
            <h3 className="mb-4 text-base font-semibold text-slate-900">
              AI Screening Results
            </h3>

            <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-5">
              <p className="text-sm text-slate-600">
                Predicted Category
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-3">
                <h4 className="text-2xl font-semibold text-slate-900">
                  Pneumonia
                </h4>
                <Badge variant="warning">Demo Prediction</Badge>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-slate-500">
                    Model Confidence
                  </p>
                  <p className="mt-1 text-xl font-semibold text-slate-900">
                    91%
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Experimental Severity
                  </p>
                  <p className="mt-1 text-xl font-semibold text-slate-900">
                    Moderate · 58/100
                  </p>
                </div>
              </div>
            </div>
          </section>

          <hr className="border-slate-200" />

          {/* Summary */}
          <section>
            <h3 className="mb-3 text-base font-semibold text-slate-900">
              Screening Summary
            </h3>

            <p className="text-sm leading-7 text-slate-600">
              In this demonstration, the AI model has assigned the
              uploaded chest X-ray to the Pneumonia category with a
              displayed confidence score of 91%. An experimental
              severity score of 58/100 is also shown.
            </p>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              These values are illustrative demo data and do not
              represent an actual analysis of a medical image.
            </p>
          </section>

          <hr className="border-slate-200" />

          {/* Disclaimer */}
          <section className="rounded-xl border border-amber-200 bg-amber-50 p-5">
            <h3 className="font-semibold text-amber-900">
              Important Medical Disclaimer
            </h3>

            <p className="mt-2 text-sm leading-6 text-amber-800">
              CXR-AI is an AI-assisted screening project and is not
              a substitute for professional medical diagnosis.
              Confidence scores are not diagnostic certainty, and
              severity scoring is experimental and not clinically
              validated. This report contains mock data for
              demonstration purposes only. Consult a qualified
              healthcare professional for medical interpretation.
            </p>
          </section>

          {/* Footer */}
          <div className="border-t border-slate-200 pt-5">
            <p className="text-xs leading-5 text-slate-500">
              Generated by CXR-AI · AI-Assisted Chest X-ray
              Screening System
            </p>
          </div>
        </div>
      </Card>

      {/* Navigation */}
      <div className="mt-6 flex flex-wrap gap-3 print:hidden">
        <Link href="/screening/result">
          <Button variant="outline">Back to Results</Button>
        </Link>

        <Link href="/history">
          <Button variant="outline">View History</Button>
        </Link>

        <Link href="/dashboard">
          <Button>Go to Dashboard</Button>
        </Link>
      </div>

      <style jsx global>{`
        @media print {
          body {
            background: white !important;
          }

          aside,
          header {
            display: none !important;
          }

          main {
            padding: 0 !important;
          }

          .shadow-sm {
            box-shadow: none !important;
          }
        }
      `}</style>
    </div>
  );
}