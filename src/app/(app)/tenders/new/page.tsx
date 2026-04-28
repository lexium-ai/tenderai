"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { UploadCloud, FileSearch, CheckCircle2, FileText, ArrowRight, Download, Wand2 } from "lucide-react";

export default function NewTenderFlow() {
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  const startGeneration = () => {
    setIsGenerating(true);
    let current = 0;
    const interval = setInterval(() => {
      current += 10;
      setProgress(current);
      if (current >= 100) {
        clearInterval(interval);
        setIsGenerating(false);
        setStep(4);
      }
    }, 500);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      {/* Stepper Header */}
      <div className="flex items-center justify-between mb-8 px-4 py-4 bg-white border border-[var(--color-border)] rounded-lg shadow-sm">
        <div className="flex items-center gap-2">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step >= 1 ? 'bg-[var(--color-copper)] text-white' : 'bg-[var(--color-surface)] text-[var(--color-text-muted)]'}`}>1</div>
          <span className={`font-medium ${step >= 1 ? 'text-[var(--color-navy)]' : 'text-[var(--color-text-muted)]'}`}>Upload</span>
        </div>
        <div className="flex-1 h-px bg-[var(--color-border)] mx-4"></div>
        
        <div className="flex items-center gap-2">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step >= 2 ? 'bg-[var(--color-copper)] text-white' : 'bg-[var(--color-surface)] text-[var(--color-text-muted)]'}`}>2</div>
          <span className={`font-medium ${step >= 2 ? 'text-[var(--color-navy)]' : 'text-[var(--color-text-muted)]'}`}>Review</span>
        </div>
        <div className="flex-1 h-px bg-[var(--color-border)] mx-4"></div>

        <div className="flex items-center gap-2">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step >= 3 ? 'bg-[var(--color-copper)] text-white' : 'bg-[var(--color-surface)] text-[var(--color-text-muted)]'}`}>3</div>
          <span className={`font-medium ${step >= 3 ? 'text-[var(--color-navy)]' : 'text-[var(--color-text-muted)]'}`}>Generate</span>
        </div>
        <div className="flex-1 h-px bg-[var(--color-border)] mx-4"></div>

        <div className="flex items-center gap-2">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step >= 4 ? 'bg-[var(--color-copper)] text-white' : 'bg-[var(--color-surface)] text-[var(--color-text-muted)]'}`}>4</div>
          <span className={`font-medium ${step >= 4 ? 'text-[var(--color-navy)]' : 'text-[var(--color-text-muted)]'}`}>Edit & Export</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto pb-8">
        {step === 1 && (
          <div className="max-w-3xl mx-auto mt-12">
            <h2 className="text-3xl font-display text-[var(--color-navy)] mb-2 text-center">Upload Tender Document</h2>
            <p className="text-[var(--color-text-muted)] text-center mb-8">Upload the main RFP or RFT PDF. We&apos;ll extract the requirements automatically.</p>
            
            <Card className="border-2 border-dashed border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-dark)]/5 transition-colors cursor-pointer" onClick={() => setStep(2)}>
              <CardContent className="flex flex-col items-center justify-center py-24 text-center">
                <div className="p-4 rounded-full bg-white shadow-sm mb-4">
                  <UploadCloud className="h-10 w-10 text-[var(--color-copper)]" />
                </div>
                <h3 className="text-lg font-semibold text-[var(--color-navy)] mb-1">Click to upload or drag and drop</h3>
                <p className="text-sm text-[var(--color-text-muted)]">PDF documents up to 50MB.</p>
              </CardContent>
            </Card>
          </div>
        )}

        {step === 2 && (
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-display text-[var(--color-navy)]">RFP Requirements Found</h2>
                <p className="text-[var(--color-text-muted)]">We extracted 4 mandatory requirements. Your profile matches 3.</p>
              </div>
              <Button onClick={() => setStep(3)} className="gap-2">
                Continue to Generation <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              {[
                { req: "ISO 9001 Quality Management Certification", match: true },
                { req: "Public Liability Insurance ($20M minimum)", match: true },
                { req: "Minimum 3 years experience in government facilities", match: true },
                { req: "Site Safety Supervisor Certificate", match: false },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white border border-[var(--color-border)] rounded-lg shadow-sm">
                  <div className="flex items-start gap-3">
                    <FileSearch className="h-5 w-5 text-[var(--color-text-muted)] mt-0.5" />
                    <span className="font-medium text-[var(--color-navy)]">{item.req}</span>
                  </div>
                  {item.match ? (
                    <div className="flex items-center gap-2 text-[var(--color-success)] bg-[var(--color-success)]/10 px-3 py-1 rounded border border-[var(--color-success)]/20 text-sm font-medium">
                      <CheckCircle2 className="h-4 w-4" /> Found in Profile
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-[var(--color-error)] bg-[var(--color-error)]/10 px-3 py-1 rounded border border-[var(--color-error)]/20 text-sm font-medium">
                      Missing from Profile
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="max-w-2xl mx-auto mt-20 text-center">
            {!isGenerating ? (
              <>
                <div className="mx-auto w-20 h-20 bg-[var(--color-amber)]/20 text-[var(--color-amber)] rounded-full flex items-center justify-center mb-6">
                  <Wand2 className="h-10 w-10" />
                </div>
                <h2 className="text-3xl font-display text-[var(--color-navy)] mb-4">Ready to Write Your Response</h2>
                <p className="text-[var(--color-text-muted)] mb-8 text-lg">
                  We&apos;ll use your company profile and the parsed requirements to draft a highly-tailored, compliant bid.
                </p>
                <Button size="lg" className="w-full text-lg h-14" onClick={startGeneration}>
                  Generate Full Response
                </Button>
              </>
            ) : (
              <div className="space-y-8">
                <h2 className="text-2xl font-display text-[var(--color-navy)] animate-pulse">Drafting your bid...</h2>
                <Progress value={progress} className="h-3" />
                <div className="text-left bg-white border border-[var(--color-border)] p-6 rounded-lg shadow-sm text-[var(--color-text-muted)] font-mono text-sm h-48 flex flex-col justify-end overflow-hidden">
                  <div className="space-y-2">
                    <div className={progress > 10 ? "text-[var(--color-success)]" : ""}>[✓] Reading tender structure...</div>
                    <div className={progress > 30 ? "text-[var(--color-success)]" : (progress > 10 ? "text-[var(--color-navy)] animate-pulse" : "opacity-30")}>[ ] Matching company profile evidence...</div>
                    <div className={progress > 60 ? "text-[var(--color-success)]" : (progress > 30 ? "text-[var(--color-navy)] animate-pulse" : "opacity-30")}>[ ] Drafting Executive Summary...</div>
                    <div className={progress > 80 ? "text-[var(--color-success)]" : (progress > 60 ? "text-[var(--color-navy)] animate-pulse" : "opacity-30")}>[ ] Building Pricing Table...</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {step === 4 && (
          <div className="h-full flex gap-6">
            {/* Split Pane Left: PDF Viewer Placeholder */}
            <div className="w-1/2 bg-[var(--color-surface-dark)] rounded-lg flex items-center justify-center border border-[var(--color-border)] shadow-inner">
              <div className="text-center text-white/50">
                <FileText className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p>Original RFP PDF Viewer</p>
              </div>
            </div>

            {/* Split Pane Right: Generated Response */}
            <div className="w-1/2 flex flex-col gap-4">
              <div className="flex items-center justify-between bg-white p-4 rounded-lg border border-[var(--color-border)] shadow-sm">
                <div>
                  <h3 className="font-display font-semibold text-[var(--color-navy)]">Executive Summary</h3>
                  <p className="text-xs text-[var(--color-text-muted)]">AI Confidence: High • 350 words</p>
                </div>
                <Button variant="outline" size="sm">Regenerate Section</Button>
              </div>

              <div className="flex-1 bg-white p-8 rounded-lg border border-[var(--color-border)] shadow-sm overflow-y-auto">
                <h1 className="text-2xl font-display text-[var(--color-navy)] mb-6">1. Executive Summary</h1>
                <div className="space-y-4 text-[var(--color-text-primary)] leading-relaxed">
                  <p>Doe Electrical Services Pty Ltd is pleased to submit this proposal for the Department of Education Electrical Upgrades project. With over 15 years of experience delivering Tier-2 electrical infrastructure, we possess the precise technical capabilities and compliance framework required for this critical public works initiative.</p>
                  <p>Our methodology focuses on zero-disruption implementation, aligning perfectly with the requirement to complete main switchboard replacements outside of school operating hours.</p>
                  <p>We hold active ISO 9001 certification and the mandated $20M Public Liability insurance, ensuring a fully compliant and risk-mitigated partnership.</p>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-auto pt-4">
                <Button variant="outline" className="gap-2">
                  <FileText className="h-4 w-4" /> Save Draft
                </Button>
                <Button className="gap-2">
                  <Download className="h-4 w-4" /> Export as Word
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
