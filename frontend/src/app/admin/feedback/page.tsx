
"use client";

import { useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const initialFeedback = [
  {
    id: "FDB-1001",
    caseId: "CXR-2025",
    category: "Pneumonia",
    reviewer: "Dr. Ananya Nair",
    type: "Prediction Disagreement",
    priority: "High",
    status: "Open",
    date: "October 16, 2026",
    comments: "Demo feedback: reviewer disagrees with the predicted category.",
  },
  {
    id: "FDB-1002",
    caseId: "CXR-2024",
    category: "TB",
    reviewer: "Dr. Rahul Menon",
    type: "Needs Further Review",
    priority: "High",
    status: "Open",
    date: "October 15, 2026",
    comments: "Demo feedback: additional expert review requested.",
  },
  {
    id: "FDB-1003",
    caseId: "CXR-2022",
    category: "Pneumonia",
    reviewer: "Reviewer Demo",
    type: "Model Concern",
    priority: "Medium",
    status: "In Review",
    date: "October 14, 2026",
    comments: "Demo feedback: inspect the model output and explanation.",
  },
  {
    id: "FDB-1004",
    caseId: "CXR-2021",
    category: "Normal",
    reviewer: "Dr. Meera Thomas",
    type: "General Feedback",
    priority: "Low",
    status: "Resolved",
    date: "October 12, 2026",
    comments: "Demo feedback: illustrative resolved feedback item.",
  },
];

export default function AdminFeedbackPage() {
  const [feedback, setFeedback] = useState(initialFeedback);
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filteredFeedback = feedback.filter((item) => {
    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" || item.priority === priorityFilter;

    const matchesSearch = [
      item.id,
      item.caseId,
      item.reviewer,
      item.category,
      item.type,
    ].some((value) =>
      value.toLowerCase().includes(search.toLowerCase())
    );

    return matchesStatus && matchesPriority && matchesSearch;
  });

  const updateStatus = (
    id: string,
    status: "Open" | "In Review" | "Resolved"
  ) => {
    setFeedback((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Feedback Management"
        description="Inspect reviewer feedback, investigate model concerns, and track resolution status."
        action={
          <Link href="/admin">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
        }
      />

      <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm leading-6 text-amber-800">
          <strong>Demo Mode:</strong> All feedback records are mock data.
          Status changes work in this page's temporary state only and
          are not saved to a database.
        </p>
      </div>

      {/* Summary */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="p-5">
          <p className="text-sm text-slate-500">Total Feedback</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {feedback.length}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Open</p>
          <p className="mt-2 text-2xl font-semibold text-red-600">
            {feedback.filter((item) => item.status === "Open").length}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">In Review</p>
          <p className="mt-2 text-2xl font-semibold text-amber-600">
            {feedback.filter((item) => item.status === "In Review").length}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Resolved</p>
          <p className="mt-2 text-2xl font-semibold text-green-600">
            {feedback.filter((item) => item.status === "Resolved").length}
          </p>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6 p-5">
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label
              htmlFor="feedback-search"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Search Feedback
            </label>
            <input
              id="feedback-search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search ID, case, reviewer..."
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label
              htmlFor="feedback-status"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Status
            </label>
            <select
              id="feedback-status"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            >
              <option value="All">All Statuses</option>
              <option value="Open">Open</option>
              <option value="In Review">In Review</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="feedback-priority"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Priority
            </label>
            <select
              id="feedback-priority"
              value={priorityFilter}
              onChange={(event) => setPriorityFilter(event.target.value)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            >
              <option value="All">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Feedback List */}
      <div className="space-y-4">
        {filteredFeedback.map((item) => (
          <Card key={item.id} className="p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-semibold text-slate-900">
                    {item.id}
                  </h2>

                  <Badge
                    variant={
                      item.priority === "High"
                        ? "danger"
                        : item.priority === "Medium"
                        ? "warning"
                        : "default"
                    }
                  >
                    {item.priority} Priority
                  </Badge>

                  <Badge
                    variant={
                      item.status === "Resolved"
                        ? "success"
                        : item.status === "In Review"
                        ? "warning"
                        : "danger"
                    }
                  >
                    {item.status}
                  </Badge>
                </div>

                <p className="mt-3 text-sm font-medium text-slate-800">
                  {item.type} · Case {item.caseId}
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.comments}
                </p>

                <p className="mt-3 text-xs text-slate-500">
                  Submitted by {item.reviewer} · {item.date} ·
                  Category: {item.category}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-2">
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
                        item.status === "Open" ? "In Review" : "Resolved"
                      )
                    }
                  >
                    {item.status === "Open"
                      ? "Start Review"
                      : "Mark Resolved"}
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}

        {filteredFeedback.length === 0 && (
          <Card className="p-12 text-center">
            <h3 className="font-semibold text-slate-900">
              No feedback found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try changing your search or filters.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
