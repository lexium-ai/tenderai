"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { BarChart, TrendingUp, AlertCircle, FileCheck } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-8 max-w-7xl mx-auto">
      <div>
        <h2 className="text-3xl font-display text-[var(--color-navy)]">Performance Analytics</h2>
        <p className="text-[var(--color-text-muted)] mt-1">Track your win rates and identify areas to improve your bids.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-[var(--color-text-muted)]">Overall Win Rate</p>
                <h3 className="text-3xl font-display text-[var(--color-navy)] mt-2">68%</h3>
              </div>
              <div className="p-2 bg-[var(--color-success)]/10 rounded">
                <TrendingUp className="h-5 w-5 text-[var(--color-success)]" />
              </div>
            </div>
            <p className="text-xs text-[var(--color-success)] mt-4 font-medium">+12% vs last year</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-[var(--color-text-muted)]">Total Won Revenue</p>
                <h3 className="text-3xl font-display text-[var(--color-navy)] mt-2">{formatCurrency(4250000)}</h3>
              </div>
              <div className="p-2 bg-[var(--color-copper)]/10 rounded">
                <BarChart className="h-5 w-5 text-[var(--color-copper)]" />
              </div>
            </div>
            <p className="text-xs text-[var(--color-text-muted)] mt-4">Year to date</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-[var(--color-text-muted)]">Avg Time per Bid</p>
                <h3 className="text-3xl font-display text-[var(--color-navy)] mt-2">24 mins</h3>
              </div>
              <div className="p-2 bg-[var(--color-amber)]/20 rounded">
                <FileCheck className="h-5 w-5 text-[var(--color-amber-dark)]" />
              </div>
            </div>
            <p className="text-xs text-[var(--color-success)] mt-4 font-medium">-14 hours vs manual</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-[var(--color-text-muted)]">Profile Compliance</p>
                <h3 className="text-3xl font-display text-[var(--color-navy)] mt-2">92%</h3>
              </div>
              <div className="p-2 bg-[var(--color-error)]/10 rounded">
                <AlertCircle className="h-5 w-5 text-[var(--color-error)]" />
              </div>
            </div>
            <p className="text-xs text-[var(--color-error)] mt-4 font-medium">Missing: Quality Manual</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="min-h-[400px]">
          <CardHeader>
            <CardTitle>Revenue by Trade Category</CardTitle>
            <CardDescription>Distribution of won contracts across services</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center h-[300px] text-[var(--color-text-light)] border border-dashed border-[var(--color-border)] rounded-lg m-6 bg-[var(--color-surface)]">
            Chart Placeholder (Recharts)
          </CardContent>
        </Card>
        
        <Card className="min-h-[400px]">
          <CardHeader>
            <CardTitle>Common Missing Requirements</CardTitle>
            <CardDescription>Items causing compliance warnings in recent bids</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Environmental Management Plan", count: 8, severity: "High" },
                { name: "Indigenous Participation Plan", count: 5, severity: "Medium" },
                { name: "Working at Heights Certification", count: 3, severity: "Low" }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-[var(--color-surface)] rounded-md border border-[var(--color-border)]">
                  <div>
                    <h4 className="font-medium text-[var(--color-navy)]">{item.name}</h4>
                    <p className="text-xs text-[var(--color-text-muted)] mt-1">Flagged in {item.count} recent tenders</p>
                  </div>
                  <Button variant="outline" size="sm">Upload Now</Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
