
"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Textarea from "@/components/ui/Textarea";

const applications: Record<
  string,
  {
    id: string;
    name: string;
    email: string;
    profession: string;
    registrationNumber: string;
    authority: string;
    submittedAt: string;
    status: string;
  }
> = {
  "VER-1001": {
    id: "VER-1001",
    name: "Dr. Ananya Nair",
    email: "ananya@example.com",
    profession: "Medical Doctor",
    registrationNumber: "MED-123456",
    authority: "State Medical Council",
    submittedAt: "October 16, 2026",
    status: "Pending",
  },
  "VER-1002": {
    id: "VER-1002",
    name: "Dr. Rahul Menon",
    email: "rahul@example.com",
    profession: "Radiologist",
    registrationNumber: "RAD-789012",
    authority: "State Medical Council",
    submittedAt: "October 15, 2026",
    status: "Pending",
  },
  "VER-1003": {
    id: "VER-1003",
    name: "Dr. Meera Thomas",
    email: "meera@example.com",
    profession: "Medical Doctor",
    registrationNumber: "MED-456789",
    authority: "National Medical Register",
    submittedAt: "October 14, 2026",
    status: "Approved",
  },
  "VER-1004": {
    id: "VER-1004",
    name: "Dr. Arjun Kumar",
    email: "arjun@example.com",
    profession: "Pulmonologist",
    registrationNumber: "PUL-234567",
    authority: "State Medical Council",
    submittedAt: "October 13, 2026",
    status: "Rejected",
  },
};

export default function VerificationDetailsPage() {
  const params = useParams<{ id: string }>();
  const application = applications[params.id];

  const [decision, setDecision] = useState("");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");

  if (!application) {
    return (
      <div className="mx-auto max-w-4xl">
        <Card className="p-8 text-center">
          <h1 className="text-xl font-semibold text-slate-900">
            Application Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            This application is not available in the demo dataset.
          </p>
          <Link href="/admin/verifications" className="mt-5 inline-block">
            <Button>Back to Verifications</Button>
          </Link>
        </Card>
      </div>
    );
  }

  const handleDecision = () => {
    if (application.status !== "Pending") {
      setMessage("This demo application has already been processed.");
      return;
    }

    if (!decision) {
      setMessage("Please select Approve or Reject.");
      return;
    }

    if (decision === "Rejected" && !reason.trim()) {
      setMessage("Please provide a reason for rejection.");
      return;
    }

    setMessage(
      `Demo decision: application ${decision.toLowerCase()}${decision === "Rejected" ? `. Reason: ${reason}` : ""}. This change has not been saved to a database.`
    );
  };

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Verification Details"
        description={`Review the professional credentials for ${application.name}.`}
        action={
          <Link href="/admin/verifications">
            <Button variant="outline">Back to Queue</Button>
          </Link>
        }
      />

      <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm leading-6 text-amber-800">
          <strong>Demo Mode:</strong> The displayed details are mock
          data. Approval does not verify a real medical license or
          grant actual practitioner access.
        </p>
      </div>

      <Card className="mb-6 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-500">Application ID</p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-900">
              {application.id}
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Submitted {application.submittedAt}
            </p>
          </div>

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
        </div>
      </Card>

      <Card className="mb-6 p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Practitioner Information
        </h2>

        <div className="mt-5 grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-sm text-slate-500">Full Name</p>
            <p className="mt-1 font-medium text-slate-900">
              {application.name}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Email Address</p>
            <p className="mt-1 font-medium text-slate-900">
              {application.email}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Profession</p>
            <p className="mt-1 font-medium text-slate-900">
              {application.profession}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Professional Registration Number
            </p>
            <p className="mt-1 font-medium text-slate-900">
              {application.registrationNumber}
            </p>
          </div>

          <div className="sm:col-span-2">
            <p className="text-sm text-slate-500">Issuing Authority</p>
            <p className="mt-1 font-medium text-slate-900">
              {application.authority}
            </p>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Verification Decision
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          In the production system, the administrator must inspect
          the submitted credential and independently verify the
          practitioner's registration before making a decision.
        </p>

        {application.status === "Pending" ? (
          <div className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="decision"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Decision
              </label>

              <select
                id="decision"
                value={decision}
                onChange={(event) => {
                  setDecision(event.target.value);
                  setMessage("");
                }}
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select a decision</option>
                <option value="Approved">Approve Application</option>
                <option value="Rejected">Reject Application</option>
              </select>
            </div>

            {decision === "Rejected" && (
              <Textarea
                label="Reason for Rejection"
                placeholder="Explain why the application is being rejected..."
                value={reason}
                onChange={(event) => {
                  setReason(event.target.value);
                  setMessage("");
                }}
                rows={4}
              />
            )}

            {message && (
              <p
                className="rounded-lg bg-blue-50 p-3 text-sm leading-6 text-blue-800"
                role="status"
              >
                {message}
              </p>
            )}

            <Button onClick={handleDecision}>
              Submit Decision
            </Button>
          </div>
        ) : (
          <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-slate-700">
              This application is already marked as {application.status}.
              The status is part of the mock dataset.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
