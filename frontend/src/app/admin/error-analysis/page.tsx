
"use client";

import { useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const initialCases = [
  {
    id: "ERR-1001",
    caseId: "CXR-2025",
    predicted: "Pneumonia",
    reviewerAssessment: "Needs further review",
    confidence: "91%",
    errorType: "Prediction Disagreement",
    priority: "High",
    status: "Open",
    date: "October 16, 2026",
  },
  {
    id: "ERR-1002",
    caseId: "CXR-2024",
    predicted: "TB",
    reviewerAssessment: "Disagreement reported",
    confidence: "88%",
    errorType: "Potential Misclassification",
    priority: "High",
    status: "Investigating",
    date: "October 15, 2026",
  },
  {
    id: "ERR-1003",
    caseId: "CXR-2022",
    predicted: "Pneumonia",
    reviewerAssessment: "Needs further review",
    confidence: "84%",
    errorType: "Low Confidence",
    priority: "Medium",
    status: "Open",
    date: "October 14, 2026",
  },
  {
    id: "ERR-1004",
    caseId: "CXR-2021",
    predicted: "Normal",
    reviewerAssessment: "Agreement reported",
    confidence: "94%",
    errorType: "General Feedback",
    priority: "Low",
    status: "Resolved",
    date: "October 12, 2026",
  },
];

export default function AdminErrorAnalysisPage() {
  const [cases, setCases] = useState(initialCases);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filteredCases = cases.filter((item) => {
    const matchesCategory =
      categoryFilter === "All" || item.predicted === categoryFilter;

    const matchesType =
      typeFilter === "All" || item.errorType === typeFilter;

    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    const matchesSearch = [
      item.id,
      item.caseId,
      item.predicted,
      item.reviewerAssessment,
    ].some((value) =>
      value.toLowerCase().includes(search.toLowerCase())
    );

    return (
      matchesCategory &&
      matchesType &&
      matchesStatus &&
      matchesSearch
    );
  });

  const updateStatus = (
    id: string,
    status: "Open" | "Investigating" | "Resolved"
  ) => {
    setCases((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Error Analysis"
        description="Investigate potential model errors, reviewer disagreements, and cases requiring further evaluation."
        action={
          <Link href="/admin">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
        }
      />

      {/* Demo Notice */}
      <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm leading-6 text-amber-800">
          <strong>Demo Mode:</strong> All records are illustrative.
          A reviewer disagreement does not independently establish
          that an AI prediction is wrong. Real error analysis requires
          appropriate reference labels and expert evaluation.
        </p>
      </div>

      {/* Summary */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="p-5">
          <p className="text-sm text-slate-500">Flagged Cases</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {cases.length}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Open Investigations</p>
          <p className="mt-2 text-2xl font-semibold text-red-600">
            {cases.filter((item) => item.status === "Open").length}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Being Investigated</p>
          <p className="mt-2 text-2xl font-semibold text-amber-600">
            {cases.filter((item) => item.status === "Investigating").length}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Resolved</p>
          <p className="mt-2 text-2xl font-semibold text-green-600">
            {cases.filter((item) => item.status === "Resolved").length}
          </p>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6 p-5">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div>
            <label
              htmlFor="error-search"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Search
            </label>
            <input
              id="error-search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search case or error ID..."
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label
              htmlFor="error-category"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Predicted Category
            </label>
            <select
              id="error-category"
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            >
              <option value="All">All Categories</option>
              <option value="TB">TB</option>
              <option value="Pneumonia">Pneumonia</option>
              <option value="Normal">Normal</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="error-type"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Error Type
            </label>
            <select
              id="error-type"
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            >
              <option value="All">All Types</option>
              <option value="Prediction Disagreement">
                Prediction Disagreement
              </option>
              <option value="Potential Misclassification">
                Potential Misclassification
              </option>
              <option value="Low Confidence">Low Confidence</option>
              <option value="General Feedback">General Feedback</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="error-status"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Investigation Status
            </label>
            <select
              id="error-status"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            >
              <option value="All">All Statuses</option>
              <option value="Open">Open</option>
              <option value="Investigating">Investigating</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Cases */}
      <Card className="overflow-hidden">
        <div className="border-b border-slate-200 p-5">
          <h2 className="font-semibold text-slate-900">
            Flagged Cases
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Showing {filteredCases.length} of {cases.length} demo records.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Error / Case ID</th>
                <th className="px-5 py-4 font-medium">Prediction</th>
                <th className="px-5 py-4 font-medium">Confidence</th>
                <th className="px-5 py-4 font-medium">Error Type</th>
                <th className="px-5 py-4 font-medium">Priority</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-right font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredCases.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-900">{item.id}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {item.caseId}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-slate-700">
                    {item.predicted}
                  </td>

                  <td className="px-5 py-4 text-slate-700">
                    {item.confidence}
                  </td>

                  <td className="px-5 py-4 text-slate-700">
                    {item.errorType}
                  </td>

                  <td className="px-5 py-4">
                    <Badge
                      variant={
                        item.priority === "High"
                          ? "danger"
                          : item.priority === "Medium"
                          ? "warning"
                          : "default"
                      }
                    >
                      {item.priority}
                    </Badge>
                  </td>

                  <td className="px-5 py-4">
                    <Badge
                      variant={
                        item.status === "Resolved"
                          ? "success"
                          : item.status === "Investigating"
                          ? "warning"
                          : "danger"
                      }
                    >
                      {item.status}
                    </Badge>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Link href={`/reviewer/cases/${item.caseId}`}>
                        <Button variant="outline" size="sm">
                          View Case
                        </Button>
                      </Link>

                      {item.status !== "Resolved" && (
                        <Button
                          size="sm"
                          onClick={() =>
                            updateStatus(
                              item.id,
                              item.status === "Open"
                                ? "Investigating"
                                : "Resolved"
                            )
                          }
                        >
                          {item.status === "Open"
                            ? "Investigate"
                            : "Resolve"}
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredCases.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-12 text-center text-slate-500"
                  >
                    No flagged cases match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <p className="mt-4 text-xs text-slate-500">
        Investigation statuses are temporary and reset when the page
        is refreshed. No model is automatically retrained from this data.
      </p>
    </div>
  );
}
