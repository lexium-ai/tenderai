"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Check, CreditCard } from "lucide-react";

export default function BillingPage() {
  return (
    <div className="flex flex-col gap-8 max-w-5xl mx-auto">
      <div>
        <h2 className="text-3xl font-display text-[var(--color-navy)]">Billing & Subscription</h2>
        <p className="text-[var(--color-text-muted)] mt-1">Manage your plan and usage limits.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <Card className="border-t-4 border-t-[var(--color-copper)]">
            <CardHeader>
              <CardTitle>Current Plan: Growth</CardTitle>
              <CardDescription>Billed $99.00 monthly. Next billing date is May 15, 2026.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-[var(--color-navy)]">Tenders Generated</span>
                    <span className="text-[var(--color-text-muted)]">12 / 20 used</span>
                  </div>
                  <Progress value={(12/20)*100} className="h-2" />
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-[var(--color-navy)]">Team Seats</span>
                    <span className="text-[var(--color-text-muted)]">2 / 3 used</span>
                  </div>
                  <Progress value={(2/3)*100} className="h-2" />
                </div>
              </div>

              <div className="mt-8 flex gap-3">
                <Button variant="outline">Manage Subscription</Button>
                <Button>Upgrade to Pro</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 border border-[var(--color-border)] rounded-md bg-[var(--color-surface)]">
                <div className="flex items-center gap-4">
                  <div className="bg-white p-2 rounded shadow-sm border border-[var(--color-border)]">
                    <CreditCard className="h-6 w-6 text-[var(--color-navy)]" />
                  </div>
                  <div>
                    <p className="font-medium text-[var(--color-navy)]">Visa ending in 4242</p>
                    <p className="text-xs text-[var(--color-text-muted)]">Expires 12/28</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="text-[var(--color-copper)]">Update</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="bg-[var(--color-surface)] border-none shadow-none">
            <CardHeader>
              <CardTitle className="text-lg">Need more capacity?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-sm text-[var(--color-text-primary)]">
                <p>The Pro plan includes:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2"><Check className="h-4 w-4 text-[var(--color-success)] mt-0.5" /> Unlimited Tenders</li>
                  <li className="flex items-start gap-2"><Check className="h-4 w-4 text-[var(--color-success)] mt-0.5" /> Unlimited Team Seats</li>
                  <li className="flex items-start gap-2"><Check className="h-4 w-4 text-[var(--color-success)] mt-0.5" /> White-label PDF Output</li>
                  <li className="flex items-start gap-2"><Check className="h-4 w-4 text-[var(--color-success)] mt-0.5" /> Dedicated Account Manager</li>
                </ul>
                <div className="pt-4 mt-4 border-t border-[var(--color-border)]">
                  <p className="text-2xl font-display text-[var(--color-navy)] mb-4">$199<span className="text-sm font-sans text-[var(--color-text-muted)]">/mo</span></p>
                  <Button className="w-full">Upgrade Now</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
