"use client";

import Link from "next/link";
import { useState } from "react";

import XrayUploader from "@/components/screening/XrayUploader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function ScreeningUploadPage() {
  const [file, setFile] = useState<File | null>(null);

  return (
    <div className="mx-auto max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/screening/new"
          className="text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          ← Back to Screening
        </Link>

        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-900">
          Upload Chest X-ray
        </h1>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Upload a clear chest X-ray image for AI-assisted screening.
        </p>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs font-medium">
          <span className="text-blue-600">1. Upload</span>
          <span className="text-slate-400">2. Confirm</span>
          <span className="text-slate-400">3. Analyze</span>
          <span className="text-slate-400">4. Result</span>
        </div>

        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full w-1/4 rounded-full bg-blue-600" />
        </div>
      </div>

      {/* Upload card */}
      <Card className="p-6">
        <XrayUploader onFileChange={setFile} />
      </Card>

      {/* Guidelines */}
      <Card className="mt-6 p-6">
        <h2 className="text-base font-semibold text-slate-900">
          Image guidelines
        </h2>

        <ul className="mt-4 space-y-3 text-sm text-slate-600">
          <li className="flex gap-3">
            <span className="text-blue-600">✓</span>
            Use a clear chest X-ray image.
          </li>

          <li className="flex gap-3">
            <span className="text-blue-600">✓</span>
            Make sure the image is readable and not heavily obscured.
          </li>

          <li className="flex gap-3">
            <span className="text-blue-600">✓</span>
            Supported formats are JPG and PNG.
          </li>

          <li className="flex gap-3">
            <span className="text-blue-600">✓</span>
            Maximum file size is 10 MB.
          </li>
        </ul>
      </Card>

      {/* Actions */}
      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link href="/screening/new">
          <Button variant="outline" className="w-full sm:w-auto">
            Back
          </Button>
        </Link>

        <Link
          href={file ? "/screening/confirm" : "#"}
          onClick={(event) => {
            if (!file) {
              event.preventDefault();
            }
          }}
        >
          <Button
            size="lg"
            disabled={!file}
            className="w-full sm:w-auto"
          >
            Continue to Confirmation →
          </Button>
        </Link>
      </div>
    </div>
  );
}