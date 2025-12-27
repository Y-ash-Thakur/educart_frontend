import { AdminLayout } from "@/components/layout/AdminLayout";
import { StatCard } from "@/components/common/StatCard";
import { DataTable, StatusBadge } from "@/components/common/DataTable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  BookOpen,
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Plus,
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  { title: "Total Users", value: "12,543", icon: Users, trend: { value: 12, positive: true } },
  { title: "Active Courses", value: 48, icon: BookOpen, trend: { value: 5, positive: true } },
  { title: "Sessions This Month", value: 1250, icon: Calendar, trend: { value: 8, positive: true } },
  { title: "Revenue", value: "$48,352", icon: DollarSign, trend: { value: 3, positive: false } },
];

const recentUsers = [
  { id: "1", name: "Sarah Johnson", email: "sarah@example.com", role: "Student", status: "Active", joinDate: "Dec 20, 2024" },
  { id: "2", name: "Michael Chen", email: "michael@example.com", role: "Student", status: "Active", joinDate: "Dec 19, 2024" },
  { id: "3", name: "Emily Rodriguez", email: "emily@example.com", role: "Parent", status: "Pending", joinDate: "Dec 18, 2024" },
  { id: "4", name: "David Kim", email: "david@example.com", role: "Student", status: "Active", joinDate: "Dec 17, 2024" },
  { id: "5", name: "Jessica Brown", email: "jessica@example.com", role: "Counsellor", status: "Active", joinDate: "Dec 16, 2024" },
];

const recentSessions = [
  { id: "1", student: "Sarah Johnson", counsellor: "Mark Williams", type: "Career Guidance", date: "Dec 27, 2024", status: "Completed" },
  { id: "2", student: "Michael Chen", counsellor: "Dr. Amanda Foster", type: "Academic Review", date: "Dec 27, 2024", status: "Active" },
  { id: "3", student: "David Kim", counsellor: "James Chen", type: "Study Abroad", date: "Dec 28, 2024", status: "Pending" },
];

const userColumns = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "role", label: "Role" },
  { key: "status", label: "Status", render: (user: typeof recentUsers[0]) => <StatusBadge status={user.status} /> },
  { key: "joinDate", label: "Joined" },
];

const sessionColumns = [
  { key: "student", label: "Student" },
  { key: "counsellor", label: "Counsellor" },
  { key: "type", label: "Type" },
  { key: "date", label: "Date" },
  { key: "status", label: "Status", render: (session: typeof recentSessions[0]) => <StatusBadge status={session.status} /> },
];

export default function AdminPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">Overview of your platform's performance.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" asChild>
              <Link to="/admin/reports">
                View Reports
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add User
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>User Growth</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Chart placeholder</p>
                  <p className="text-sm">User growth over time</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Revenue Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <DollarSign className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Chart placeholder</p>
                  <p className="text-sm">Monthly revenue breakdown</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Users */}
        <Card variant="elevated">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Users</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/admin/users">View All</Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <DataTable
              data={recentUsers}
              columns={userColumns}
              onView={() => {}}
              onEdit={() => {}}
              onDelete={() => {}}
            />
          </CardContent>
        </Card>

        {/* Recent Sessions */}
        <Card variant="elevated">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Sessions</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/admin/sessions">View All</Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <DataTable
              data={recentSessions}
              columns={sessionColumns}
              onView={() => {}}
            />
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
