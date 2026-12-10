
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/layout/PageHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const screenings: Record<
  string,
  {
    id: string;
    date: string;
    filename: string;
    category: string;
    confidence: string;
    severity: string;
    severityScore: number;
  }
> = {
  "CXR-1025": {
    id: "CXR-1025",
    date: "September 29, 2026",
    filename: "chest-xray.png",
    category: "Pneumonia",
    confidence: "91%",
    severity: "Moderate",
    severityScore: 58,
  },
  "CXR-1024": {
    id: "CXR-1024",
    date: "September 28, 2026",
    filename: "chest-xray-1024.png",
    category: "Normal",
    confidence: "96%",
    severity: "Not assessed",
    severityScore: 0,
  },
  "CXR-1023": {
    id: "CXR-1023",
    date: "September 27, 2026",
    filename: "chest-xray-1023.png",
    category: "Pneumonia",
    confidence: "91%",
    severity: "Moderate",
    severityScore: 58,
  },
  "CXR-1022": {
    id: "CXR-1022",
    date: "September 26, 2026",
    filename: "chest-xray-1022.png",
    category: "TB",
    confidence: "88%",
    severity: "Not assessed",
    severityScore: 0,
  },
  "CXR-1021": {
    id: "CXR-1021",
    date: "September 25, 2026",
    filename: "chest-xray-1021.png",
    category: "Normal",
    confidence: "94%",
    severity: "Not assessed",
    severityScore: 0,
  },
};

export default async function HistoryDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const screening = screenings[id];

  if (!screening) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Screening Details"
        description={`Detailed summary for screening ${screening.id}.`}
        action={
          <Link href="/history">
            <Button variant="outline">Back to History</Button>
          </Link>
        }
      />

      {/* Screening Information */}
      <Card className="mb-6 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-500">Screening ID</p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-900">
              {screening.id}
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              {screening.date}
            </p>
          </div>

          <Badge variant="success">Completed</Badge>
        </div>

        <div className="mt-6 grid gap-5 border-t border-slate-200 pt-6 sm:grid-cols-2">
          <div>
            <p className="text-sm text-slate-500">Uploaded File</p>
            <p className="mt-1 font-medium text-slate-900">
              {screening.filename}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Analysis Type</p>
            <p className="mt-1 font-medium text-slate-900">
              AI-assisted chest X-ray screening
            </p>
          </div>
        </div>
      </Card>

      {/* Results */}
      <Card className="mb-6 p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Screening Results
        </h2>

        <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50/50 p-5">
          <p className="text-sm text-slate-500">Predicted Category</p>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h3 className="text-2xl font-semibold text-slate-900">
              {screening.category}
            </h3>

            <Badge
              variant={
                screening.category === "Normal" ? "success" : "warning"
              }
            >
              Demo Prediction
            </Badge>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-sm text-slate-500">Model Confidence</p>
              <p className="mt-1 text-xl font-semibold text-slate-900">
                {screening.confidence}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Experimental Severity
              </p>
              <p className="mt-1 text-xl font-semibold text-slate-900">
                {screening.severity}
                {screening.severityScore > 0 &&
                  ` · ${screening.severityScore}/100`}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Actions */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Explore Screening
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Open the related screening pages for more information.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/screening/result">
            <Button>View Result</Button>
          </Link>

          <Link href="/screening/explainability">
            <Button variant="outline">Explainability</Button>
          </Link>

          <Link href="/screening/severity">
            <Button variant="outline">Severity Details</Button>
          </Link>

          <Link href="/screening/report">
            <Button variant="outline">View Report</Button>
          </Link>
        </div>
      </Card>

      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm leading-6 text-amber-800">
          <strong>Demo Notice:</strong> All screening records and results
          on this page are mock data. Confidence scores are not diagnostic
          certainty, and experimental severity scores are not clinically
          validated. This system is not a substitute for professional
          medical diagnosis.
        </p>
      </div>
    </div>
  );
}