import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FlowAnimation } from "./FlowAnimation";

export function Hero() {
  return (
    <section className="relative min-h-screen bg-[var(--color-navy)] bg-paper-texture overflow-hidden flex items-center pt-20 pb-12">
      {/* Blueprint Grid Background */}
      <div className="absolute inset-0 bg-blueprint-grid opacity-30 pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-12">
        
        {/* Left Side Content (60%) */}
        <div className="w-full lg:w-[60%] flex flex-col items-start pt-10 lg:pt-0">
          <div className="mb-6 inline-flex items-center rounded-sm bg-[var(--color-copper)]/10 px-3 py-1 border border-[var(--color-copper)]/20">
            <span className="text-sm font-medium text-[var(--color-copper-light)] tracking-wide uppercase">
              Built for contractors. Not startups.
            </span>
          </div>
          
          <h1 className="mb-6 font-display text-5xl sm:text-6xl lg:text-[64px] font-normal leading-[1.1] text-white tracking-tight">
            Win More Contracts. <br className="hidden sm:block" />
            <span className="text-[var(--color-border)]">Stop Drowning in Paperwork.</span>
          </h1>
          
          <p className="mb-10 max-w-2xl text-lg sm:text-xl text-[var(--color-text-light)] leading-relaxed">
            Upload any government or corporate RFP. TenderAI reads it, matches it to your company profile, and writes a professional bid response — in minutes, not days.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Button asChild size="lg" className="w-full sm:w-auto h-14 px-8 text-base shadow-elevated">
              <Link href="/dashboard">Start Your First Tender — Free</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto h-14 px-8 text-base border-white/20 text-white hover:bg-white/5">
              <Link href="#how-it-works">See How It Works</Link>
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-4 text-sm text-[var(--color-text-light)]">
            <div className="flex -space-x-2">
              <div className="h-8 w-8 rounded-full border-2 border-[var(--color-navy)] bg-gray-600"></div>
              <div className="h-8 w-8 rounded-full border-2 border-[var(--color-navy)] bg-gray-500"></div>
              <div className="h-8 w-8 rounded-full border-2 border-[var(--color-navy)] bg-gray-400"></div>
            </div>
            <p>Join 500+ trade businesses winning with AI</p>
          </div>
        </div>

        {/* Right Side Animation (40%) */}
        <div className="w-full lg:w-[40%] hidden lg:block" id="how-it-works">
          <FlowAnimation />
        </div>
      </div>
    </section>
  );
}
