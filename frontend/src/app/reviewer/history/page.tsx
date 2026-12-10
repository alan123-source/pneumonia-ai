
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const reviews = [
  {
    caseId: "CXR-2023",
    category: "Normal",
    confidence: "96%",
    decision: "Agree with AI prediction",
    date: "September 27, 2026",
    comments: "Demo review: prediction accepted for illustration.",
  },
  {
    caseId: "CXR-2021",
    category: "TB",
    confidence: "89%",
    decision: "Needs further review",
    date: "September 25, 2026",
    comments: "Demo review: additional assessment requested.",
  },
  {
    caseId: "CXR-2019",
    category: "Pneumonia",
    confidence: "84%",
    decision: "Disagree with AI prediction",
    date: "September 23, 2026",
    comments: "Demo review: prediction requires further evaluation.",
  },
];

export default function ReviewerHistoryPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Review History"
        description="View previously reviewed cases and their recorded demo decisions."
        action={
          <Link href="/reviewer/cases">
            <Button>View Case Queue</Button>
          </Link>
        }
      />

      {/* Summary */}
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <p className="text-sm text-slate-500">Completed Reviews</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {reviews.length}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Agreed with Prediction</p>
          <p className="mt-2 text-2xl font-semibold text-green-600">
            {
              reviews.filter((review) =>
                review.decision === "Agree with AI prediction"
              ).length
            }
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Needs Further Review</p>
          <p className="mt-2 text-2xl font-semibold text-amber-600">
            {
              reviews.filter((review) =>
                review.decision === "Needs further review"
              ).length
            }
          </p>
        </Card>
      </div>

      {/* Review History */}
      <Card className="overflow-hidden">
        <div className="border-b border-slate-200 p-5">
          <h2 className="font-semibold text-slate-900">
            Previous Reviews
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Showing {reviews.length} illustrative review records.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Case ID</th>
                <th className="px-5 py-4 font-medium">Category</th>
                <th className="px-5 py-4 font-medium">Confidence</th>
                <th className="px-5 py-4 font-medium">Decision</th>
                <th className="px-5 py-4 font-medium">Review Date</th>
                <th className="px-5 py-4 text-right font-medium">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {reviews.map((review) => (
                <tr
                  key={review.caseId}
                  className="transition hover:bg-slate-50"
                >
                  <td className="px-5 py-4 font-medium text-slate-900">
                    {review.caseId}
                  </td>

                  <td className="px-5 py-4 text-slate-700">
                    {review.category}
                  </td>

                  <td className="px-5 py-4 text-slate-700">
                    {review.confidence}
                  </td>

                  <td className="px-5 py-4">
                    <Badge
                      variant={
                        review.decision === "Agree with AI prediction"
                          ? "success"
                          : review.decision === "Needs further review"
                          ? "warning"
                          : "danger"
                      }
                    >
                      {review.decision}
                    </Badge>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {review.date}
                  </td>

                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/reviewer/cases/${review.caseId}`}
                      className="font-medium text-blue-600 hover:text-blue-700"
                    >
                      View Case →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Review Comments */}
      <section className="mt-6">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">
          Review Comments
        </h2>

        <div className="space-y-4">
          {reviews.map((review) => (
            <Card key={review.caseId} className="p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-medium text-slate-900">
                    {review.caseId}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {review.date}
                  </p>
                </div>

                <Badge variant="info">{review.category}</Badge>
              </div>

              <p className="mt-4 text-sm leading-6 text-slate-600">
                {review.comments}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <p className="mt-5 text-xs text-slate-500">
        Demo data only. Review records and comments are illustrative
        and are not saved to a database.
      </p>
    </div>
  );
}
