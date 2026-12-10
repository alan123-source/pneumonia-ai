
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
];

export default function ReviewerDashboardPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Reviewer Dashboard"
        description="Review assigned chest X-ray screening cases and track your review activity."
        action={
          <Link href="/reviewer/cases">
            <Button>View All Cases</Button>
          </Link>
        }
      />

      {/* Summary Cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="p-5">
          <p className="text-sm text-slate-500">Assigned Cases</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">
            24
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Total cases assigned to you
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Pending Reviews</p>
          <p className="mt-3 text-3xl font-semibold text-amber-600">
            8
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Cases awaiting review
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Reviewed Cases</p>
          <p className="mt-3 text-3xl font-semibold text-green-600">
            16
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Reviews completed
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">High Priority</p>
          <p className="mt-3 text-3xl font-semibold text-red-600">
            5
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Cases marked for priority review
          </p>
        </Card>
      </div>

      {/* Recent Cases */}
      <Card className="overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Cases
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Review assigned cases and their current status.
            </p>
          </div>

          <Link
            href="/reviewer/history"
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            View Review History →
          </Link>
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
                <th className="px-5 py-4 text-right font-medium">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {cases.map((item) => (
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
            </tbody>
          </table>
        </div>
      </Card>

      <p className="mt-4 text-xs text-slate-500">
        Demo data only. These cases and statistics are illustrative
        and do not represent actual medical screening records.
      </p>
    </div>
  );
}