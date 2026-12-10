
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const recentActivity = [
  {
    id: "ACT-001",
    activity: "Practitioner verification submitted",
    user: "Dr. Ananya Nair",
    date: "October 16, 2026",
    status: "Pending",
  },
  {
    id: "ACT-002",
    activity: "New screening completed",
    user: "Screening User",
    date: "October 15, 2026",
    status: "Completed",
  },
  {
    id: "ACT-003",
    activity: "Practitioner verification approved",
    user: "Dr. Rahul Menon",
    date: "October 14, 2026",
    status: "Approved",
  },
  {
    id: "ACT-004",
    activity: "Model feedback submitted",
    user: "Medical Reviewer",
    date: "October 14, 2026",
    status: "New",
  },
];

const quickActions = [
  {
    title: "Practitioner Verifications",
    description: "Review professional credentials and manage verification requests.",
    href: "/admin/verifications",
    action: "Review Requests",
  },
  {
    title: "User Management",
    description: "View registered users and their account roles.",
    href: "/admin/users",
    action: "Manage Users",
  },
  {
    title: "Model Analytics",
    description: "Review model metrics and evaluation summaries.",
    href: "/admin/models",
    action: "View Analytics",
  },
  {
    title: "Feedback & Error Analysis",
    description: "Inspect feedback and potential model errors.",
    href: "/admin/feedback",
    action: "Review Feedback",
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Admin Dashboard"
        description="Monitor platform activity, practitioner verification, and AI model evaluation."
        action={
          <Badge variant="info">Administrator View</Badge>
        }
      />

      {/* Demo Notice */}
      <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4">
        <p className="text-sm leading-6 text-blue-800">
          <strong>Demo Dashboard:</strong> All statistics and activity
          records are illustrative mock data. Administrative actions
          are not connected to a backend yet.
        </p>
      </div>

      {/* Overview Statistics */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="p-5">
          <p className="text-sm text-slate-500">Registered Users</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">
            248
          </p>
          <p className="mt-2 text-xs text-slate-500">
            All account types
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Pending Verifications</p>
          <p className="mt-3 text-3xl font-semibold text-amber-600">
            12
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Awaiting administrator review
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Total Screenings</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">
            1,426
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Illustrative platform activity
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Feedback Items</p>
          <p className="mt-3 text-3xl font-semibold text-blue-600">
            18
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Awaiting review
          </p>
        </Card>
      </div>

      {/* Quick Actions */}
      <section className="mb-8">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">
          Administration
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {quickActions.map((item) => (
            <Card key={item.href} className="p-5">
              <h3 className="font-semibold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {item.description}
              </p>

              <div className="mt-5">
                <Link href={item.href}>
                  <Button variant="outline">{item.action} →</Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Recent Activity */}
      <Card className="overflow-hidden">
        <div className="flex flex-col gap-2 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">
              Recent Platform Activity
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Illustrative events from across the platform.
            </p>
          </div>

          <Link
            href="/admin/verifications"
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            Open Verifications →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Activity</th>
                <th className="px-5 py-4 font-medium">User</th>
                <th className="px-5 py-4 font-medium">Date</th>
                <th className="px-5 py-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {recentActivity.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-medium text-slate-900">
                    {item.activity}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {item.user}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {item.date}
                  </td>

                  <td className="px-5 py-4">
                    <Badge
                      variant={
                        item.status === "Approved" ||
                        item.status === "Completed"
                          ? "success"
                          : item.status === "Pending"
                          ? "warning"
                          : "info"
                      }
                    >
                      {item.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

