import Link from "next/link";

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import PageHeader from "@/components/layout/PageHeader";

const recentScreenings = [
  {
    id: "CXR-1024",
    date: "Today, 10:42 AM",
    result: "Normal",
    confidence: "96%",
    variant: "success" as const,
  },
  {
    id: "CXR-1023",
    date: "Yesterday, 3:18 PM",
    result: "Pneumonia",
    confidence: "91%",
    variant: "warning" as const,
  },
  {
    id: "CXR-1022",
    date: "Sep 22, 11:05 AM",
    result: "TB",
    confidence: "88%",
    variant: "danger" as const,
  },
];

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Welcome back, Alan"
        description="Review your screening activity and start a new chest X-ray screening."
        action={
          <Link href="/screening/new">
            <Button size="lg">+ New Screening</Button>
          </Link>
        }
      />

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="p-5">
          <p className="text-sm font-medium text-slate-500">
            Total Screenings
          </p>

          <p className="mt-2 text-3xl font-semibold text-slate-900">
            24
          </p>

          <p className="mt-1 text-xs text-slate-500">
            All screening sessions
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm font-medium text-slate-500">
            Normal Results
          </p>

          <p className="mt-2 text-3xl font-semibold text-green-600">
            15
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Screening results classified as normal
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm font-medium text-slate-500">
            Flagged Results
          </p>

          <p className="mt-2 text-3xl font-semibold text-amber-600">
            9
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Results requiring further review
          </p>
        </Card>
      </div>

      {/* Start screening */}
      <Card className="mt-6 overflow-hidden">
        <div className="flex flex-col gap-6 p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <Badge variant="info">AI-Assisted Screening</Badge>

            <h2 className="mt-3 text-xl font-semibold text-slate-900">
              Start a new chest X-ray screening
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Upload a chest X-ray image and receive an AI-assisted screening
              result with confidence information and an explainable visual
              analysis.
            </p>
          </div>

          <Link href="/screening/new">
            <Button size="lg">Start Screening</Button>
          </Link>
        </div>
      </Card>

      {/* Recent screenings */}
      <Card className="mt-6">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Screenings
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Your latest screening activity
            </p>
          </div>

          <Link
            href="/history"
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            View All
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Screening
                </th>

                <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Date
                </th>

                <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Result
                </th>

                <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Confidence
                </th>

                <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {recentScreenings.map((screening) => (
                <tr
                  key={screening.id}
                  className="border-b border-slate-100 last:border-0"
                >
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">
                    {screening.id}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-500">
                    {screening.date}
                  </td>

                  <td className="px-6 py-4">
                    <Badge variant={screening.variant}>
                      {screening.result}
                    </Badge>
                  </td>

                  <td className="px-6 py-4 text-sm font-medium text-slate-700">
                    {screening.confidence}
                  </td>

                  <td className="px-6 py-4">
                    <Link
                      href={`/history/${screening.id}`}
                      className="text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Disclaimer */}
      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-5 py-4">
        <p className="text-sm font-medium text-amber-900">
          Important
        </p>

        <p className="mt-1 text-sm leading-6 text-amber-800">
          CXR-AI provides AI-assisted screening information and should not be
          considered a definitive medical diagnosis. Clinical decisions should
          always be made by a qualified healthcare professional.
        </p>
      </div>
    </div>
  );
}