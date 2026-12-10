
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const screenings = [
  {
    id: "CXR-1025",
    date: "September 29, 2026",
    category: "Pneumonia",
    confidence: "91%",
    status: "Completed",
  },
  {
    id: "CXR-1024",
    date: "September 28, 2026",
    category: "Normal",
    confidence: "96%",
    status: "Completed",
  },
  {
    id: "CXR-1023",
    date: "September 27, 2026",
    category: "Pneumonia",
    confidence: "91%",
    status: "Completed",
  },
  {
    id: "CXR-1022",
    date: "September 26, 2026",
    category: "TB",
    confidence: "88%",
    status: "Completed",
  },
  {
    id: "CXR-1021",
    date: "September 25, 2026",
    category: "Normal",
    confidence: "94%",
    status: "Completed",
  },
];

export default function HistoryPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Screening History"
        description="View and manage your previous chest X-ray screenings."
        action={
          <Link href="/screening/new">
            <Button>+ New Screening</Button>
          </Link>
        }
      />

      {/* Summary */}
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <p className="text-sm text-slate-500">Total Screenings</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            24
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Normal Results</p>
          <p className="mt-2 text-2xl font-semibold text-green-600">
            15
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Flagged Results</p>
          <p className="mt-2 text-2xl font-semibold text-amber-600">
            9
          </p>
        </Card>
      </div>

      {/* History Table */}
      <Card className="overflow-hidden">
        <div className="flex flex-col gap-2 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-semibold text-slate-900">
            Recent Screenings
          </h2>
          <p className="text-sm text-slate-500">
            Showing {screenings.length} demo records
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Screening ID</th>
                <th className="px-5 py-4 font-medium">Date</th>
                <th className="px-5 py-4 font-medium">Category</th>
                <th className="px-5 py-4 font-medium">Confidence</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-right font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {screenings.map((screening) => (
                <tr
                  key={screening.id}
                  className="transition hover:bg-slate-50"
                >
                  <td className="px-5 py-4 font-medium text-slate-900">
                    {screening.id}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {screening.date}
                  </td>

                  <td className="px-5 py-4">
                    <Badge
                      variant={
                        screening.category === "Normal"
                          ? "success"
                          : "warning"
                      }
                    >
                      {screening.category}
                    </Badge>
                  </td>

                  <td className="px-5 py-4 text-slate-700">
                    {screening.confidence}
                  </td>

                  <td className="px-5 py-4">
                    <Badge variant="success">{screening.status}</Badge>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/history/${screening.id}`}
                      className="font-medium text-blue-600 hover:text-blue-700"
                    >
                      View Details →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <p className="mt-4 text-xs text-slate-500">
        Demo data only. These records are illustrative and are not
        actual medical screening results.
      </p>
    </div>
  );
}