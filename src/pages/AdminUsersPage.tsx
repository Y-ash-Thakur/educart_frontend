import { AdminLayout } from "@/components/layout/AdminLayout";
import { DataTable, StatusBadge } from "@/components/common/DataTable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Search, Filter, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const users = [
  { id: "1", name: "Sarah Johnson", email: "sarah@example.com", role: "Student", status: "Active", joinDate: "Dec 20, 2024", courses: 3 },
  { id: "2", name: "Michael Chen", email: "michael@example.com", role: "Student", status: "Active", joinDate: "Dec 19, 2024", courses: 2 },
  { id: "3", name: "Emily Rodriguez", email: "emily@example.com", role: "Parent", status: "Pending", joinDate: "Dec 18, 2024", courses: 0 },
  { id: "4", name: "David Kim", email: "david@example.com", role: "Student", status: "Active", joinDate: "Dec 17, 2024", courses: 4 },
  { id: "5", name: "Jessica Brown", email: "jessica@example.com", role: "Counsellor", status: "Active", joinDate: "Dec 16, 2024", courses: 0 },
  { id: "6", name: "Robert Taylor", email: "robert@example.com", role: "Student", status: "Inactive", joinDate: "Dec 15, 2024", courses: 1 },
  { id: "7", name: "Amanda Foster", email: "amanda@example.com", role: "Counsellor", status: "Active", joinDate: "Dec 14, 2024", courses: 0 },
  { id: "8", name: "James Wilson", email: "james@example.com", role: "Student", status: "Active", joinDate: "Dec 13, 2024", courses: 5 },
];

const columns = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { 
    key: "role", 
    label: "Role",
    render: (user: typeof users[0]) => (
      <Badge variant={user.role === "Counsellor" ? "secondary" : "outline"}>
        {user.role}
      </Badge>
    )
  },
  { key: "status", label: "Status", render: (user: typeof users[0]) => <StatusBadge status={user.status} /> },
  { key: "courses", label: "Courses" },
  { key: "joinDate", label: "Joined" },
];

export default function AdminUsersPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Users</h1>
            <p className="text-muted-foreground">Manage all users on the platform.</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add User
          </Button>
        </div>

        {/* Filters */}
        <Card variant="elevated">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search users..." className="pl-10" />
              </div>
              <Select>
                <SelectTrigger className="w-full sm:w-[150px]">
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="student">Student</SelectItem>
                  <SelectItem value="parent">Parent</SelectItem>
                  <SelectItem value="counsellor">Counsellor</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-full sm:w-[150px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Users Table */}
        <DataTable
          data={users}
          columns={columns}
          onView={() => {}}
          onEdit={() => {}}
          onDelete={() => {}}
        />

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing 1-8 of 8 users
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm" disabled>
              Next
            </Button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
