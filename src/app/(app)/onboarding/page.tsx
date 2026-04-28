"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UploadCloud, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const router = useRouter();

  return (
    <div className="max-w-3xl mx-auto flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-display text-[var(--color-navy)] mb-4">Welcome to TenderAI</h1>
        <p className="text-lg text-[var(--color-text-muted)]">Let&apos;s set up your Company Vault so we can start generating your bids.</p>
      </div>

      {step === 1 && (
        <Card className="w-full">
          <CardHeader>
            <CardTitle>Step 1: Company Details</CardTitle>
            <CardDescription>This information will be injected into cover letters and executive summaries.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[var(--color-navy)]">Legal Company Name</label>
                <Input placeholder="e.g. Smith Electrical Pty Ltd" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-[var(--color-navy)]">ABN / Company Number</label>
                <Input placeholder="e.g. 12 345 678 910" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-[var(--color-navy)]">Primary Trade / Service</label>
                <select className="flex h-10 w-full rounded-[4px] border border-[var(--color-border)] bg-white px-3 py-2 text-sm ring-offset-[var(--color-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)]">
                  <option>Select Trade</option>
                  <option>Construction</option>
                  <option>Plumbing</option>
                  <option>Electrical</option>
                  <option>Commercial Cleaning</option>
                  <option>HVAC</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <Button onClick={() => setStep(2)}>Continue to Documents</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card className="w-full">
          <CardHeader>
            <CardTitle>Step 2: Core Certifications</CardTitle>
            <CardDescription>Upload your essential compliance documents. We&apos;ll automatically extract the expiry dates.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="border-2 border-dashed border-[var(--color-border)] rounded-lg p-12 text-center bg-[var(--color-surface)]">
              <UploadCloud className="h-12 w-12 text-[var(--color-text-light)] mx-auto mb-4" />
              <h3 className="text-lg font-medium text-[var(--color-navy)] mb-1">Drag and drop files here</h3>
              <p className="text-sm text-[var(--color-text-muted)] mb-4">Upload your ISO certs, Insurance, and Licenses.</p>
              <Button variant="outline">Browse Files</Button>
            </div>
            <div className="flex justify-between pt-4">
              <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
              <Button onClick={() => setStep(3)}>Continue to Preferences</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 3 && (
        <Card className="w-full border-[var(--color-success)] shadow-sm">
          <CardHeader className="text-center pb-2">
            <div className="mx-auto w-16 h-16 bg-[var(--color-success)]/10 text-[var(--color-success)] rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <CardTitle className="text-2xl font-display">Setup Complete!</CardTitle>
            <CardDescription>Your vault is ready. You can now generate your first bid.</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center pt-8">
            <Button size="lg" className="w-full max-w-sm" onClick={() => router.push('/dashboard')}>
              Go to Dashboard
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
