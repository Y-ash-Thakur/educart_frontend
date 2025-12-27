import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/common/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Calendar,
  Clock,
  MessageSquare,
  TrendingUp,
  ArrowRight,
  Play,
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  { title: "Active Courses", value: 4, icon: BookOpen, trend: { value: 12, positive: true } },
  { title: "Upcoming Sessions", value: 3, icon: Calendar },
  { title: "Hours Completed", value: 24, icon: Clock, trend: { value: 8, positive: true } },
  { title: "Unread Messages", value: 5, icon: MessageSquare },
];

const upcomingSessions = [
  {
    id: 1,
    title: "Career Planning Session",
    counsellor: "Mark Williams",
    date: "Today",
    time: "2:00 PM",
    type: "Video Call",
  },
  {
    id: 2,
    title: "Academic Review",
    counsellor: "Dr. Amanda Foster",
    date: "Tomorrow",
    time: "10:00 AM",
    type: "In-Person",
  },
  {
    id: 3,
    title: "Study Abroad Consultation",
    counsellor: "James Chen",
    date: "Dec 30",
    time: "3:30 PM",
    type: "Video Call",
  },
];

const recentCourses = [
  {
    id: 1,
    title: "College Application Mastery",
    progress: 65,
    nextLesson: "Writing Your Personal Statement",
  },
  {
    id: 2,
    title: "Career Discovery Workshop",
    progress: 40,
    nextLesson: "Industry Exploration",
  },
  {
    id: 3,
    title: "Stress Management for Students",
    progress: 80,
    nextLesson: "Mindfulness Techniques",
  },
];

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Welcome back, John!</h1>
            <p className="text-muted-foreground">Here's what's happening with your learning journey.</p>
          </div>
          <Button asChild>
            <Link to="/dashboard/courses">
              Browse Courses
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Upcoming Sessions */}
          <Card variant="elevated" className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Upcoming Sessions</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/dashboard/sessions">View All</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingSessions.map((session) => (
                <div
                  key={session.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Calendar className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">{session.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        with {session.counsellor}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{session.date}</p>
                    <p className="text-sm text-muted-foreground">{session.time}</p>
                  </div>
                  <Badge variant="outline">{session.type}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Progress Overview */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Weekly Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-40">
                <div className="text-center">
                  <div className="relative inline-flex">
                    <svg className="h-32 w-32">
                      <circle
                        className="text-muted"
                        strokeWidth="8"
                        stroke="currentColor"
                        fill="transparent"
                        r="56"
                        cx="64"
                        cy="64"
                      />
                      <circle
                        className="text-primary"
                        strokeWidth="8"
                        strokeDasharray={351.86}
                        strokeDashoffset={351.86 * 0.28}
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="transparent"
                        r="56"
                        cx="64"
                        cy="64"
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold">
                      72%
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">Weekly goal completion</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4 p-3 rounded-lg bg-secondary/10">
                <TrendingUp className="h-5 w-5 text-secondary" />
                <span className="text-sm font-medium">You're ahead of schedule!</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Courses */}
        <Card variant="elevated">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Continue Learning</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/dashboard/courses">View All Courses</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {recentCourses.map((course) => (
                <div
                  key={course.id}
                  className="p-4 rounded-lg border bg-card hover:shadow-md transition-shadow"
                >
                  <h4 className="font-medium mb-2">{course.title}</h4>
                  <div className="mb-3">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{course.progress}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">
                    Next: {course.nextLesson}
                  </p>
                  <Button size="sm" className="w-full">
                    <Play className="h-3 w-3 mr-2" />
                    Continue
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
