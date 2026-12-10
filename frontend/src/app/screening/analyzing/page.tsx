"use client";

import Link from "next/link";
import { useState } from "react";

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

const analysisSteps = [
  {
    title: "Image validation",
    description: "Checking the uploaded image format and quality.",
  },
  {
    title: "Image preprocessing",
    description: "Preparing the image for the screening model.",
  },
  {
    title: "AI model inference",
    description: "Analyzing patterns associated with TB and pneumonia.",
  },
  {
    title: "Generating explanation",
    description: "Preparing the visual explanation and screening summary.",
  },
];

export default function AnalyzingPage() {
  const [showResult, setShowResult] = useState(false);

  return (
    <div className="mx-auto max-w-3xl">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/screening/confirm"
          className="text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          ← Back to Confirmation
        </Link>

        <div className="mt-5">
          <Badge variant="info">Step 3 of 4</Badge>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
            Analyzing Your X-ray
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            CXR-AI is preparing your screening summary and explainability
            information.
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs font-medium">
          <span className="text-blue-600">1. Upload</span>
          <span className="text-blue-600">2. Confirm</span>
          <span className="text-blue-600">3. Analyze</span>
          <span className="text-slate-400">4. Result</span>
        </div>

        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full w-3/4 rounded-full bg-blue-600" />
        </div>
      </div>

      {/* Main analysis card */}
      <Card className="p-6 sm:p-8">
        <div className="flex flex-col items-center text-center">
          {/* Animated spinner */}
          <div className="relative flex h-24 w-24 items-center justify-center">
            <div className="absolute inset-0 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />

            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-2xl font-semibold text-blue-600">
              C
            </div>
          </div>

          <h2 className="mt-6 text-xl font-semibold text-slate-900">
            Processing your image
          </h2>

          <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
            Please wait while the screening workflow prepares the result.
            This demonstration screen does not perform actual AI analysis.
          </p>

          <Badge variant="info" className="mt-4">
            Demo Mode · Simulated Processing
          </Badge>
        </div>

        {/* Analysis steps */}
        <div className="mt-8 space-y-5">
          {analysisSteps.map((step, index) => (
            <div key={step.title} className="flex gap-4">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                  index === 0
                    ? "bg-green-100 text-green-700"
                    : "bg-blue-50 text-blue-600"
                }`}
              >
                {index === 0 ? "✓" : index + 1}
              </div>

              <div>
                <h3 className="text-sm font-medium text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Simulated progress */}
        <div className="mt-8">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-slate-700">
              Demo progress
            </span>

            <span className="font-semibold text-blue-600">
              75%
            </span>
          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full w-3/4 rounded-full bg-blue-600" />
          </div>

          <p className="mt-3 text-xs text-slate-400">
            Progress is illustrative and is not connected to an AI model.
          </p>
        </div>
      </Card>

      {/* Disclaimer */}
      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
        <p className="text-sm font-semibold text-amber-900">
          Important
        </p>

        <p className="mt-1 text-sm leading-6 text-amber-800">
          This interface is a demonstration. No medical prediction is being
          generated. Actual screening results will be available after the
          AI model is integrated.
        </p>
      </div>

      {/* Demo navigation */}
      <div className="mt-8 flex justify-end">
        {!showResult ? (
          <Button
            size="lg"
            onClick={() => setShowResult(true)}
          >
            Simulate Analysis Complete →
          </Button>
        ) : (
          <Link href="/screening/result">
            <Button size="lg">
              View Demo Result →
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}