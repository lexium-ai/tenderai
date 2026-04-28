"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { UserPlus, MoreHorizontal, ShieldAlert } from "lucide-react";

export default function TeamPage() {
  const team = [
    { name: "John Doe", email: "john@doeelectrical.com.au", role: "Owner", status: "Active" },
    { name: "Sarah Jenkins", email: "sarah@doeelectrical.com.au", role: "Editor", status: "Active" },
    { name: "Michael Chen", email: "michael@doeelectrical.com.au", role: "Viewer", status: "Invited" },
  ];

  return (
    <div className="flex flex-col gap-8 max-w-5xl mx-auto">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-display text-[var(--color-navy)]">Team Management</h2>
          <p className="text-[var(--color-text-muted)] mt-1">Manage who can view and edit your tender responses.</p>
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-start justify-between border-b border-[var(--color-border)] pb-6">
          <div>
            <CardTitle>Invite Team Member</CardTitle>
            <CardDescription>Add colleagues to collaborate on bids.</CardDescription>
          </div>
          <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)] bg-[var(--color-surface)] px-3 py-1 rounded-full border border-[var(--color-border)]">
            <ShieldAlert className="h-4 w-4 text-[var(--color-copper)]" />
            <span>2 seats remaining on Growth Plan</span>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input placeholder="colleague@company.com" />
            </div>
            <select className="h-10 rounded-[4px] border border-[var(--color-border)] bg-white px-3 py-2 text-sm ring-offset-[var(--color-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)]">
              <option>Editor</option>
              <option>Viewer</option>
            </select>
            <Button className="gap-2">
              <UserPlus className="h-4 w-4" /> Send Invite
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <table className="w-full text-sm text-left">
            <thead className="bg-[var(--color-surface)] border-b border-[var(--color-border)] text-[var(--color-text-muted)] uppercase text-xs">
              <tr>
                <th className="px-6 py-4 font-medium">Member</th>
                <th className="px-6 py-4 font-medium">Role</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 text-right"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {team.map((member, i) => (
                <tr key={i} className="hover:bg-[var(--color-surface-dark)]/5">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-[var(--color-navy)] flex items-center justify-center text-white font-medium">
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-[var(--color-navy)]">{member.name}</p>
                        <p className="text-[var(--color-text-muted)] text-xs">{member.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[var(--color-text-primary)]">{member.role}</td>
                  <td className="px-6 py-4">
                    <Badge variant={member.status === "Active" ? "success" : "secondary"}>
                      {member.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-[var(--color-text-muted)] hover:text-[var(--color-navy)]">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
