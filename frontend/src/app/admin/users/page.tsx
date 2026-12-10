
"use client";

import { useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const users = [
  {
    id: "USR-1001",
    name: "Alan Paul John",
    email: "alan@example.com",
    role: "Screening User",
    status: "Active",
    joined: "September 20, 2026",
  },
  {
    id: "USR-1002",
    name: "Dr. Ananya Nair",
    email: "ananya@example.com",
    role: "Practitioner",
    status: "Pending Verification",
    joined: "October 16, 2026",
  },
  {
    id: "USR-1003",
    name: "Dr. Rahul Menon",
    email: "rahul@example.com",
    role: "Practitioner",
    status: "Active",
    joined: "September 15, 2026",
  },
  {
    id: "USR-1004",
    name: "Admin Demo",
    email: "admin@example.com",
    role: "Admin",
    status: "Active",
    joined: "August 10, 2026",
  },
  {
    id: "USR-1005",
    name: "Reviewer Demo",
    email: "reviewer@example.com",
    role: "Reviewer",
    status: "Active",
    joined: "September 10, 2026",
  },
  {
    id: "USR-1006",
    name: "Dr. Arjun Kumar",
    email: "arjun@example.com",
    role: "Practitioner",
    status: "Rejected",
    joined: "October 13, 2026",
  },
];

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()) ||
      user.id.toLowerCase().includes(search.toLowerCase());

    const matchesRole =
      roleFilter === "All" || user.role === roleFilter;

    const matchesStatus =
      statusFilter === "All" || user.status === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="User Management"
        description="View registered accounts, assigned roles, and account verification status."
        action={
          <Link href="/admin">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
        }
      />

      <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4">
        <p className="text-sm leading-6 text-blue-800">
          <strong>Demo Mode:</strong> User accounts and statuses are
          illustrative. Filters work locally, but changes are not
          saved to a database.
        </p>
      </div>

      {/* Statistics */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="p-5">
          <p className="text-sm text-slate-500">Total Users</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {users.length}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Screening Users</p>
          <p className="mt-2 text-2xl font-semibold text-blue-600">
            {users.filter((user) => user.role === "Screening User").length}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Practitioners</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {users.filter((user) => user.role === "Practitioner").length}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-slate-500">Pending Verification</p>
          <p className="mt-2 text-2xl font-semibold text-amber-600">
            {users.filter((user) => user.status === "Pending Verification").length}
          </p>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6 p-5">
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label
              htmlFor="user-search"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Search Users
            </label>
            <input
              id="user-search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, email, or ID..."
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label
              htmlFor="role-filter"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Filter by Role
            </label>
            <select
              id="role-filter"
              value={roleFilter}
              onChange={(event) => setRoleFilter(event.target.value)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            >
              <option value="All">All Roles</option>
              <option value="Screening User">Screening User</option>
              <option value="Practitioner">Practitioner</option>
              <option value="Reviewer">Reviewer</option>
              <option value="Admin">Admin</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="status-filter"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Filter by Status
            </label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Pending Verification">Pending Verification</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Users Table */}
      <Card className="overflow-hidden">
        <div className="border-b border-slate-200 p-5">
          <h2 className="font-semibold text-slate-900">Registered Accounts</h2>
          <p className="mt-1 text-sm text-slate-500">
            Showing {filteredUsers.length} of {users.length} demo users.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">User</th>
                <th className="px-5 py-4 font-medium">Role</th>
                <th className="px-5 py-4 font-medium">Joined</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-right font-medium">Account ID</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-900">{user.name}</p>
                    <p className="mt-1 text-xs text-slate-500">{user.email}</p>
                  </td>

                  <td className="px-5 py-4">
                    <Badge variant="info">{user.role}</Badge>
                  </td>

                  <td className="px-5 py-4 text-slate-600">{user.joined}</td>

                  <td className="px-5 py-4">
                    <Badge
                      variant={
                        user.status === "Active"
                          ? "success"
                          : user.status === "Rejected"
                          ? "danger"
                          : "warning"
                      }
                    >
                      {user.status}
                    </Badge>
                  </td>

                  <td className="px-5 py-4 text-right font-medium text-slate-700">
                    {user.id}
                  </td>
                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-12 text-center text-slate-500"
                  >
                    No users match your search or filters.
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
