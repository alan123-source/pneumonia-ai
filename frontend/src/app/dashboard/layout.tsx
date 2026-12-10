import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";

const sidebarItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
  },
  {
    label: "New Screening",
    href: "/screening/new",
  },
  {
    label: "History",
    href: "/history",
  },
];

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">
        <Sidebar items={sidebarItems} />

        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <Topbar />

          <main className="flex-1 p-6 lg:p-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}