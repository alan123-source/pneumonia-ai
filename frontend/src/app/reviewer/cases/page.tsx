
"use client";

import { useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const cases = [
  {
    id: "CXR-2025",
    category: "Pneumonia",
    confidence: "91%",
    priority: "High",
    status: "Pending",
    date: "September 29, 2026",
  },
  {
    id: "CXR-2024",
    category: "TB",
    confidence: "88%",
    priority: "High",
    status: "Pending",
    date: "September 28, 2026",
  },
  {
    id: "CXR-2023",
    category: "Normal",
    confidence: "96%",
    priority: "Low",
    status: "Reviewed",
    date: "September 27, 2026",
  },
  {
    id: "CXR-2022",
    category: "Pneumonia",
    confidence: "84%",
    priority: "Medium",
    status: "Pending",
    date: "September 26, 2026",
  },
  {
    id: "CXR-2021",
    category: "TB",
    confidence: "89%",
    priority: "High",
    status: "Reviewed",
    date: "September 25, 2026",
  },
  {
    id: "CXR-2020",
    category: "Normal",
    confidence: "94%",
    priority: "Low",
    status: "Pending",
    date: "September 24, 2026",
  },
];

export default function ReviewerCasesPage() {
  const [filter, setFilter] = useState("All");

  const filteredCases =
    filter === "All"
      ? cases
      : cases.filter((item) => item.status === filter);

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Case Queue"
        description="View and manage screening cases assigned for review."
        action={
          <Link href="/reviewer">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
        }
      />

      {/* Summary */}
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <p className="text-sm text-slate-500">Total Cases</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {cases.length}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Pending Reviews</p>
          <p className="mt-2 text-2xl font-semibold text-amber-600">
            {cases.filter((item) => item.status === "Pending").length}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Reviewed Cases</p>
          <p className="mt-2 text-2xl font-semibold text-green-600">
            {cases.filter((item) => item.status === "Reviewed").length}
          </p>
        </Card>
      </div>

      {/* Filter */}
      <Card className="mb-6 p-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-medium text-slate-700">
            Filter by status:
          </span>

          {["All", "Pending", "Reviewed"].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                filter === status
                  ? "bg-blue-600 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </Card>

      {/* Cases Table */}
      <Card className="overflow-hidden">
        <div className="border-b border-slate-200 p-5">
          <h2 className="font-semibold text-slate-900">
            Assigned Cases
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Showing {filteredCases.length} of {cases.length} demo cases
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Case ID</th>
                <th className="px-5 py-4 font-medium">Category</th>
                <th className="px-5 py-4 font-medium">Confidence</th>
                <th className="px-5 py-4 font-medium">Priority</th>
                <th className="px-5 py-4 font-medium">Date</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-right font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredCases.map((item) => (
                <tr
                  key={item.id}
                  className="transition hover:bg-slate-50"
                >
                  <td className="px-5 py-4 font-medium text-slate-900">
                    {item.id}
                  </td>

                  <td className="px-5 py-4 text-slate-700">
                    {item.category}
                  </td>

                  <td className="px-5 py-4 text-slate-700">
                    {item.confidence}
                  </td>

                  <td className="px-5 py-4">
                    <Badge
                      variant={
                        item.priority === "High"
                          ? "danger"
                          : item.priority === "Medium"
                          ? "warning"
                          : "success"
                      }
                    >
                      {item.priority}
                    </Badge>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {item.date}
                  </td>

                  <td className="px-5 py-4">
                    <Badge
                      variant={
                        item.status === "Reviewed"
                          ? "success"
                          : "warning"
                      }
                    >
                      {item.status}
                    </Badge>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/reviewer/cases/${item.id}`}
                      className="font-medium text-blue-600 hover:text-blue-700"
                    >
                      Review →
                    </Link>
                  </td>
                </tr>
              ))}

              {filteredCases.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-12 text-center text-slate-500"
                  >
                    No cases found for this status.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <p className="mt-4 text-xs text-slate-500">
        Demo data only. Cases and model predictions are illustrative
        and are not actual medical screening records.
      </p>
    </div>
  );
}