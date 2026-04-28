"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Search, Plus, Filter, MoreHorizontal, FileText } from "lucide-react";
import Link from "next/link";

type TenderStatus = "Draft" | "Submitted" | "Won" | "Lost" | "Pending";

const tenders = [
  { id: "1", title: "Department of Education - Electrical Upgrades", issuer: "NSW Govt", deadline: new Date(Date.now() + 86400000 * 1).toISOString(), value: 850000, status: "Draft" as TenderStatus, updated: new Date().toISOString() },
  { id: "2", title: "City Council - Parks Facilities Maintenance", issuer: "Local Council", deadline: new Date(Date.now() + 86400000 * 4).toISOString(), value: 320000, status: "Draft" as TenderStatus, updated: new Date(Date.now() - 86400000).toISOString() },
  { id: "3", title: "Metro Rail Plumbing Maintenance", issuer: "Transport Authority", deadline: new Date(Date.now() - 86400000 * 10).toISOString(), value: 1450000, status: "Won" as TenderStatus, updated: new Date(Date.now() - 86400000 * 2).toISOString() },
  { id: "4", title: "Library HQ HVAC Installation", issuer: "City Council", deadline: new Date(Date.now() - 86400000 * 25).toISOString(), value: 275000, status: "Lost" as TenderStatus, updated: new Date(Date.now() - 86400000 * 20).toISOString() },
  { id: "5", title: "Public Hospital Substation Renewal", issuer: "Health Dept", deadline: new Date(Date.now() - 86400000 * 2).toISOString(), value: 2100000, status: "Submitted" as TenderStatus, updated: new Date(Date.now() - 86400000 * 2).toISOString() },
];

function StatusBadge({ status }: { status: TenderStatus }) {
  const styles = {
    Draft: "bg-gray-100 text-gray-800 hover:bg-gray-200 border-gray-200",
    Submitted: "bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200",
    Won: "bg-[var(--color-success)]/10 text-[var(--color-success)] hover:bg-[var(--color-success)]/20 border-[var(--color-success)]/20",
    Lost: "bg-[var(--color-error)]/10 text-[var(--color-error)] hover:bg-[var(--color-error)]/20 border-[var(--color-error)]/20",
    Pending: "bg-[var(--color-amber)]/10 text-[var(--color-amber-dark)] hover:bg-[var(--color-amber)]/20 border-[var(--color-amber)]/20",
  };

  return (
    <Badge className={styles[status]} variant="outline">
      {status}
    </Badge>
  );
}

export default function TendersPage() {
  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto">
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-[var(--color-text-light)]" />
          <Input placeholder="Search tenders by name or issuer..." className="pl-9" />
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <Button asChild className="gap-2 w-full sm:w-auto">
            <Link href="/tenders/new">
              <Plus className="h-4 w-4" />
              New Tender
            </Link>
          </Button>
        </div>
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-[var(--color-text-primary)]">
              <thead className="text-xs text-[var(--color-text-muted)] uppercase bg-[var(--color-surface)] border-b border-[var(--color-border)]">
                <tr>
                  <th scope="col" className="px-6 py-4">Tender Details</th>
                  <th scope="col" className="px-6 py-4">Issuer</th>
                  <th scope="col" className="px-6 py-4">Value</th>
                  <th scope="col" className="px-6 py-4">Deadline</th>
                  <th scope="col" className="px-6 py-4">Status</th>
                  <th scope="col" className="px-6 py-4"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {tenders.map((tender) => (
                  <tr key={tender.id} className="hover:bg-black/5 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-white p-2 rounded border border-[var(--color-border)] shadow-sm">
                          <FileText className="h-4 w-4 text-[var(--color-navy)]" />
                        </div>
                        <div>
                          <div className="font-semibold text-[var(--color-navy)] group-hover:text-[var(--color-copper)] transition-colors">{tender.title}</div>
                          <div className="text-xs text-[var(--color-text-light)] mt-0.5">Updated {formatDate(tender.updated)}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[var(--color-text-muted)]">{tender.issuer}</td>
                    <td className="px-6 py-4 font-medium">{formatCurrency(tender.value)}</td>
                    <td className="px-6 py-4 text-[var(--color-text-muted)]">{formatDate(tender.deadline)}</td>
                    <td className="px-6 py-4">
                      <StatusBadge status={tender.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-[var(--color-text-light)] hover:text-[var(--color-navy)]">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
