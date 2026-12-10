
"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import PageHeader from "@/components/layout/PageHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Textarea from "@/components/ui/Textarea";

const cases: Record<
  string,
  {
    id: string;
    category: string;
    confidence: string;
    priority: string;
    date: string;
    severity: string;
    severityScore: number;
  }
> = {
  "CXR-2025": {
    id: "CXR-2025",
    category: "Pneumonia",
    confidence: "91%",
    priority: "High",
    date: "September 29, 2026",
    severity: "Moderate",
    severityScore: 58,
  },
  "CXR-2024": {
    id: "CXR-2024",
    category: "TB",
    confidence: "88%",
    priority: "High",
    date: "September 28, 2026",
    severity: "Not assessed",
    severityScore: 0,
  },
  "CXR-2023": {
    id: "CXR-2023",
    category: "Normal",
    confidence: "96%",
    priority: "Low",
    date: "September 27, 2026",
    severity: "Not assessed",
    severityScore: 0,
  },
  "CXR-2022": {
    id: "CXR-2022",
    category: "Pneumonia",
    confidence: "84%",
    priority: "Medium",
    date: "September 26, 2026",
    severity: "Moderate",
    severityScore: 52,
  },
  "CXR-2021": {
    id: "CXR-2021",
    category: "TB",
    confidence: "89%",
    priority: "High",
    date: "September 25, 2026",
    severity: "Not assessed",
    severityScore: 0,
  },
  "CXR-2020": {
    id: "CXR-2020",
    category: "Normal",
    confidence: "94%",
    priority: "Low",
    date: "September 24, 2026",
    severity: "Not assessed",
    severityScore: 0,
  },
};

export default function ReviewerCaseDetailsPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const caseData = cases[id];

  const [decision, setDecision] = useState("");
  const [comments, setComments] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  if (!caseData) {
    return (
      <div className="mx-auto max-w-5xl">
        <Card className="p-8 text-center">
          <h1 className="text-xl font-semibold text-slate-900">
            Case Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            The requested case does not exist in the demo dataset.
          </p>
          <div className="mt-5">
            <Link href="/reviewer/cases">
              <Button>Back to Case Queue</Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  const handleSubmit = () => {
    if (!decision) {
      setError("Please select a review decision.");
      return;
    }

    if (!comments.trim()) {
      setError("Please enter your review comments.");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Case Details"
        description={`Review screening case ${caseData.id}.`}
        action={
          <Link href="/reviewer/cases">
            <Button variant="outline">Back to Queue</Button>
          </Link>
        }
      />

      {/* Case Information */}
      <Card className="mb-6 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-500">Case ID</p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-900">
              {caseData.id}
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Submitted on {caseData.date}
            </p>
          </div>

          <Badge
            variant={
              caseData.priority === "High"
                ? "danger"
                : caseData.priority === "Medium"
                ? "warning"
                : "success"
            }
          >
            {caseData.priority} Priority
          </Badge>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* X-ray Preview */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Chest X-ray
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Illustrative placeholder for the uploaded medical image.
          </p>

          <div className="mt-5 flex aspect-square items-center justify-center rounded-xl border border-slate-200 bg-slate-100">
            <div className="max-w-xs px-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl text-slate-400">
                +
              </div>
              <p className="mt-4 font-medium text-slate-700">
                X-ray Preview
              </p>
              <p className="mt-2 text-sm text-slate-500">
                The actual chest X-ray will appear here when real image
                data is connected.
              </p>
            </div>
          </div>
        </Card>

        {/* AI Prediction */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900">
            AI Screening Results
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Mock model output for reviewer inspection.
          </p>

          <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50/50 p-5">
            <p className="text-sm text-slate-500">
              Predicted Category
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-3">
              <h3 className="text-2xl font-semibold text-slate-900">
                {caseData.category}
              </h3>
              <Badge variant="warning">Demo Prediction</Badge>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">
                    Model Confidence
                  </span>
                  <span className="font-semibold text-slate-900">
                    {caseData.confidence}
                  </span>
                </div>

                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-blue-600"
                    style={{
                      width: caseData.confidence,
                    }}
                  />
                </div>
              </div>

              <div className="border-t border-blue-200 pt-4">
                <p className="text-sm text-slate-500">
                  Experimental Severity
                </p>
                <p className="mt-1 text-lg font-semibold text-slate-900">
                  {caseData.severity}
                  {caseData.severityScore > 0 &&
                    ` · ${caseData.severityScore}/100`}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm leading-6 text-amber-800">
              Demo data only. Model predictions and severity scores
              are illustrative and must not be used for clinical
              decisions.
            </p>
          </div>
        </Card>
      </div>

      {/* Review Form */}
      <Card className="mt-6 p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Reviewer Assessment
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Record a demonstration review decision and supporting comments.
          </p>
        </div>

        {submitted ? (
          <div className="rounded-xl border border-green-200 bg-green-50 p-6">
            <Badge variant="success">Demo Review Submitted</Badge>

            <h3 className="mt-3 text-lg font-semibold text-green-900">
              Review recorded successfully
            </h3>

            <p className="mt-2 text-sm leading-6 text-green-800">
              Decision: {decision}
            </p>

            <p className="mt-2 text-sm leading-6 text-green-800">
              Comments: {comments}
            </p>

            <p className="mt-3 text-xs text-green-700">
              This confirmation is temporary and is not saved to a database.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Button
                variant="outline"
                onClick={() => {
                  setSubmitted(false);
                  setDecision("");
                  setComments("");
                }}
              >
                Edit Review
              </Button>

              <Link href="/reviewer/cases">
                <Button>Back to Queue</Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <label
                htmlFor="decision"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Review Decision
              </label>

              <select
                id="decision"
                value={decision}
                onChange={(event) => {
                  setDecision(event.target.value);
                  setError("");
                }}
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select a decision</option>
                <option value="Agree with AI prediction">
                  Agree with AI prediction
                </option>
                <option value="Disagree with AI prediction">
                  Disagree with AI prediction
                </option>
                <option value="Needs further review">
                  Needs further review
                </option>
              </select>
            </div>

            <Textarea
              label="Review Comments"
              placeholder="Enter your observations and review comments..."
              value={comments}
              onChange={(event) => {
                setComments(event.target.value);
                setError("");
              }}
              rows={5}
            />

            {error && (
              <p className="text-sm text-red-600">{error}</p>
            )}

            <div className="flex flex-wrap gap-3">
              <Button onClick={handleSubmit}>
                Submit Review
              </Button>

              <Link href="/reviewer/cases">
                <Button variant="outline">Cancel</Button>
              </Link>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
