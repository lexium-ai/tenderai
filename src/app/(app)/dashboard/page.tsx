"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency, deadlineColor } from "@/lib/utils";
import { FileText, Trophy, DollarSign, Clock, Plus, ArrowRight } from "lucide-react";
import Link from "next/link";

// Mock Data for the Dashboard
const stats = [
  { title: "Active Tenders", value: "4", icon: FileText, trend: "+1 this week" },
  { title: "Tenders Won (90d)", value: "12", icon: Trophy, trend: "75% win rate" },
  { title: "Pipeline Value", value: formatCurrency(4250000), icon: DollarSign, trend: "+$1.2M vs last month" },
];

const upcomingDeadlines = [
  { id: "1", title: "Department of Education - Electrical Upgrades", issuer: "NSW Govt", deadline: new Date(Date.now() + 86400000 * 1).toISOString(), daysLeft: 1, value: 850000 },
  { id: "2", title: "City Council - Parks Facilities Maintenance", issuer: "Local Council", deadline: new Date(Date.now() + 86400000 * 4).toISOString(), daysLeft: 4, value: 320000 },
  { id: "3", title: "Health District - HVAC Preventative", issuer: "Health Dept", deadline: new Date(Date.now() + 86400000 * 12).toISOString(), daysLeft: 12, value: 1200000 },
];

const recentActivity = [
  { id: "1", action: "Generated Response", target: "Dept of Education", time: "2 hours ago", user: "Sarah J." },
  { id: "2", action: "Uploaded Document", target: "ISO 9001 Certificate", time: "5 hours ago", user: "You" },
  { id: "3", action: "Won Contract", target: "Metro Rail Plumbing Maintenance", time: "1 day ago", user: "System" },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8 max-w-7xl mx-auto">
      {/* Page Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-display text-[var(--color-navy)]">Bid Centre Overview</h2>
          <p className="text-[var(--color-text-muted)] mt-1">Track your active tenders and pipeline performance.</p>
        </div>
        <Button asChild className="gap-2 shrink-0">
          <Link href="/tenders/new">
            <Plus className="h-4 w-4" />
            Start New Tender
          </Link>
        </Button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-t-4 border-t-[var(--color-copper)]">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-[var(--color-text-muted)] font-sans">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-5 w-5 text-[var(--color-copper)]" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-display text-[var(--color-navy)]">{stat.value}</div>
              <p className="text-xs text-[var(--color-text-light)] mt-1">
                {stat.trend}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Deadlines List */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between border-b border-[var(--color-border)] pb-4">
            <div>
              <CardTitle>Upcoming Deadlines</CardTitle>
              <CardDescription>Active bids requiring attention</CardDescription>
            </div>
            <Link href="/tenders" className="text-sm text-[var(--color-copper)] font-medium hover:underline flex items-center gap-1">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-[var(--color-border)]">
              {upcomingDeadlines.map((tender) => (
                <div key={tender.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-6 hover:bg-black/5 transition-colors group">
                  <div className="flex items-start gap-4 mb-4 sm:mb-0">
                    <div className="mt-1 bg-[var(--color-surface)] p-2 rounded border border-[var(--color-border)]">
                      <FileText className="h-5 w-5 text-[var(--color-navy)]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[var(--color-navy)] group-hover:text-[var(--color-copper)] transition-colors">{tender.title}</h4>
                      <div className="flex items-center gap-3 mt-1 text-sm text-[var(--color-text-muted)]">
                        <span>{tender.issuer}</span>
                        <span className="w-1 h-1 rounded-full bg-[var(--color-border-dark)]"></span>
                        <span>{formatCurrency(tender.value)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                    <div className="flex items-center gap-1.5 text-sm font-medium">
                      <Clock className={`h-4 w-4 ${deadlineColor(tender.daysLeft)}`} />
                      <span className={deadlineColor(tender.daysLeft)}>
                        {tender.daysLeft === 1 ? 'Due Tomorrow' : `Due in ${tender.daysLeft} days`}
                      </span>
                    </div>
                    <Button variant="outline" size="sm">Resume</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Activity Feed */}
        <Card>
          <CardHeader className="border-b border-[var(--color-border)] pb-4">
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest actions in your org</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="relative pl-6 border-l-2 border-[var(--color-border)] space-y-8">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="relative">
                  <span className="absolute -left-[33px] top-1 h-4 w-4 rounded-full border-2 border-white bg-[var(--color-amber)]" />
                  <p className="text-sm font-medium text-[var(--color-navy)]">
                    {activity.action}
                  </p>
                  <p className="text-sm text-[var(--color-text-muted)] mt-0.5">
                    {activity.target}
                  </p>
                  <div className="flex items-center gap-2 mt-2 text-xs text-[var(--color-text-light)]">
                    <span>{activity.user}</span>
                    <span>•</span>
                    <span>{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
