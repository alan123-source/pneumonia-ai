
"use client";

import { useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const applications = [
  {
    id: "VER-1001",
    name: "Dr. Ananya Nair",
    email: "ananya@example.com",
    profession: "Medical Doctor",
    registrationNumber: "MED-123456",
    authority: "State Medical Council",
    submittedAt: "October 16, 2026",
    status: "Pending",
  },
  {
    id: "VER-1002",
    name: "Dr. Rahul Menon",
    email: "rahul@example.com",
    profession: "Radiologist",
    registrationNumber: "RAD-789012",
    authority: "State Medical Council",
    submittedAt: "October 15, 2026",
    status: "Pending",
  },
  {
    id: "VER-1003",
    name: "Dr. Meera Thomas",
    email: "meera@example.com",
    profession: "Medical Doctor",
    registrationNumber: "MED-456789",
    authority: "National Medical Register",
    submittedAt: "October 14, 2026",
    status: "Approved",
  },
  {
    id: "VER-1004",
    name: "Dr. Arjun Kumar",
    email: "arjun@example.com",
    profession: "Pulmonologist",
    registrationNumber: "PUL-234567",
    authority: "State Medical Council",
    submittedAt: "October 13, 2026",
    status: "Rejected",
  },
];

export default function VerificationQueuePage() {
  const [filter, setFilter] = useState("All");

  const filteredApplications =
    filter === "All"
      ? applications
      : applications.filter((application) => application.status === filter);

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Practitioner Verifications"
        description="Review professional registration details and manage practitioner verification requests."
        action={
          <Link href="/admin">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
        }
      />

      {/* Demo Notice */}
      <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4">
        <p className="text-sm leading-6 text-blue-800">
          <strong>Demo Mode:</strong> These practitioner applications
          are mock records. No actual credentials are being verified,
          and administrative decisions are not saved to a database.
        </p>
      </div>

      {/* Statistics */}
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <p className="text-sm text-slate-500">Total Applications</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {applications.length}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Pending Review</p>
          <p className="mt-2 text-2xl font-semibold text-amber-600">
            {applications.filter((item) => item.status === "Pending").length}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Approved</p>
          <p className="mt-2 text-2xl font-semibold text-green-600">
            {applications.filter((item) => item.status === "Approved").length}
          </p>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6 p-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-medium text-slate-700">
            Application status:
          </span>

          {["All", "Pending", "Approved", "Rejected"].map((status) => (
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

      {/* Applications Table */}
      <Card className="overflow-hidden">
        <div className="border-b border-slate-200 p-5">
          <h2 className="font-semibold text-slate-900">
            Verification Applications
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Showing {filteredApplications.length} of {applications.length} demo applications.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Practitioner</th>
                <th className="px-5 py-4 font-medium">Profession</th>
                <th className="px-5 py-4 font-medium">Registration No.</th>
                <th className="px-5 py-4 font-medium">Submitted</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-right font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredApplications.map((application) => (
                <tr key={application.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-900">
                      {application.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {application.email}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-slate-700">
                    {application.profession}
                  </td>

                  <td className="px-5 py-4 text-slate-700">
                    {application.registrationNumber}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {application.submittedAt}
                  </td>

                  <td className="px-5 py-4">
                    <Badge
                      variant={
                        application.status === "Approved"
                          ? "success"
                          : application.status === "Rejected"
                          ? "danger"
                          : "warning"
                      }
                    >
                      {application.status}
                    </Badge>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/admin/verifications/${application.id}`}
                      className="font-medium text-blue-600 hover:text-blue-700"
                    >
                      Review →
                    </Link>
                  </td>
                </tr>
              ))}

              {filteredApplications.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-slate-500"
                  >
                    No applications found for this status.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
