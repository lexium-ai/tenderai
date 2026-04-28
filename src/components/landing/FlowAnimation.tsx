"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { UploadCloud, FileSearch, GitMerge, FileText, Download, CheckCircle2 } from "lucide-react";

export function FlowAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Map scroll progress to the 5 stages
  const stage1Opacity = useTransform(scrollYProgress, [0, 0.1, 0.2, 1], [0, 1, 1, 0]);
  const stage1Y = useTransform(scrollYProgress, [0, 0.1, 0.2], [50, 0, -20]);

  const stage2Opacity = useTransform(scrollYProgress, [0.15, 0.25, 0.4, 1], [0, 1, 1, 0]);
  const stage2Y = useTransform(scrollYProgress, [0.15, 0.25, 0.4], [50, 0, -20]);

  const stage3Opacity = useTransform(scrollYProgress, [0.35, 0.45, 0.6, 1], [0, 1, 1, 0]);
  const stage3Y = useTransform(scrollYProgress, [0.35, 0.45, 0.6], [50, 0, -20]);

  const stage4Opacity = useTransform(scrollYProgress, [0.55, 0.65, 0.8, 1], [0, 1, 1, 0]);
  const stage4Y = useTransform(scrollYProgress, [0.55, 0.65, 0.8], [50, 0, -20]);

  const stage5Opacity = useTransform(scrollYProgress, [0.75, 0.85, 1, 1], [0, 1, 1, 1]);
  const stage5Y = useTransform(scrollYProgress, [0.75, 0.85, 1], [50, 0, 0]);

  return (
    <div ref={containerRef} className="h-[200vh] relative w-full">
      <div className="sticky top-1/4 w-full h-[50vh] flex flex-col items-center justify-center">
        
        {/* Stage 1: Upload */}
        <motion.div 
          style={{ opacity: stage1Opacity, y: stage1Y }}
          className="absolute w-full max-w-sm stage-card"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-full bg-[var(--color-copper)]/20 text-[var(--color-copper)]">
              <UploadCloud className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-white font-semibold">Upload your RFP</h3>
              <p className="text-[var(--color-text-light)] text-sm">Any government or corporate tender PDF</p>
            </div>
          </div>
          <div className="border-2 border-dashed border-[var(--color-border-dark)] rounded-lg h-32 flex items-center justify-center bg-[var(--color-surface-dark)]/50 relative overflow-hidden">
             <motion.div 
                animate={{ y: [0, 10, 0] }} 
                transition={{ repeat: Infinity, duration: 2 }}
             >
               <FileText className="w-10 h-10 text-[var(--color-text-muted)]" />
             </motion.div>
          </div>
        </motion.div>

        {/* Stage 2: Parsing */}
        <motion.div 
          style={{ opacity: stage2Opacity, y: stage2Y }}
          className="absolute w-full max-w-sm stage-card"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-full bg-[var(--color-amber)]/20 text-[var(--color-amber)]">
              <FileSearch className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-white font-semibold">AI reads requirements</h3>
              <p className="text-[var(--color-text-light)] text-sm">Extracts deadlines, criteria, scoring</p>
            </div>
          </div>
          <div className="bg-[var(--color-surface-dark)]/50 rounded-lg p-4 relative scan-line-container h-32">
            <div className="space-y-2">
              <div className="h-2 bg-white/10 rounded w-3/4"></div>
              <div className="h-2 bg-white/10 rounded w-1/2"></div>
              <div className="h-2 bg-[var(--color-amber)]/40 rounded w-5/6"></div>
              <div className="h-2 bg-white/10 rounded w-full"></div>
            </div>
            <div className="scan-line"></div>
          </div>
        </motion.div>

        {/* Stage 3: Profile Match */}
        <motion.div 
          style={{ opacity: stage3Opacity, y: stage3Y }}
          className="absolute w-full max-w-sm stage-card"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-full bg-[var(--color-copper)]/20 text-[var(--color-copper)]">
              <GitMerge className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-white font-semibold">Matches to your company</h3>
              <p className="text-[var(--color-text-light)] text-sm">Certifications, past work, team</p>
            </div>
          </div>
          <div className="flex justify-between items-center bg-[var(--color-surface-dark)]/50 rounded-lg p-4 h-32 relative">
             <div className="text-xs text-[var(--color-text-light)] space-y-3 w-[45%]">
               <div className="text-[var(--color-amber)]">Tender Requires</div>
               <div className="bg-white/5 p-1.5 rounded">ISO 9001</div>
               <div className="bg-white/5 p-1.5 rounded">3 Similar Projects</div>
             </div>
             
             <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                <path d="M 120 60 Q 160 60 200 60" className="connecting-line" fill="none" />
                <path d="M 120 90 Q 160 90 200 90" className="connecting-line" fill="none" style={{ animationDelay: '0.5s' }} />
             </svg>

             <div className="text-xs text-[var(--color-text-light)] space-y-3 w-[45%] text-right z-10">
               <div className="text-white">Your Profile Has</div>
               <div className="flex items-center justify-end gap-1"><CheckCircle2 className="w-3 h-3 text-[var(--color-success)]" /> Active Cert</div>
               <div className="flex items-center justify-end gap-1"><CheckCircle2 className="w-3 h-3 text-[var(--color-success)]" /> 12 Projects</div>
             </div>
          </div>
        </motion.div>

        {/* Stage 4: Drafting */}
        <motion.div 
          style={{ opacity: stage4Opacity, y: stage4Y }}
          className="absolute w-full max-w-sm stage-card"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-full bg-[var(--color-amber)]/20 text-[var(--color-amber)]">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-white font-semibold">Writes your response</h3>
              <p className="text-[var(--color-text-light)] text-sm">Exec summary, methodology, pricing</p>
            </div>
          </div>
          <div className="bg-[var(--color-surface-dark)]/50 rounded-lg p-4 h-32 overflow-hidden text-sm text-[var(--color-text-light)] font-mono">
             <div className="typewriter-text mb-2">Executive Summary</div>
             <div className="typewriter-text" style={{ animationDelay: '1s', opacity: 0, animationFillMode: 'forwards', animationName: 'typewriter, fade-in' }}>We understand the requirements...</div>
             <div className="typewriter-text" style={{ animationDelay: '2s', opacity: 0, animationFillMode: 'forwards', animationName: 'typewriter, fade-in' }}>Our methodology ensures safety...</div>
          </div>
        </motion.div>

        {/* Stage 5: Export */}
        <motion.div 
          style={{ opacity: stage5Opacity, y: stage5Y }}
          className="absolute w-full max-w-sm stage-card border-[var(--color-success)]"
        >
          <div className="flex items-center justify-center flex-col text-center py-6">
            <div className="relative mb-4">
              <div className="p-4 rounded-full bg-[var(--color-success)]/20 text-[var(--color-success)] relative z-10">
                <Download className="w-10 h-10" />
              </div>
              <motion.div 
                className="absolute -bottom-1 -right-1 bg-[var(--color-success)] rounded-full p-1 z-20"
                animate={{ scale: [0, 1.2, 1] }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <CheckCircle2 className="w-5 h-5 text-white" />
              </motion.div>
            </div>
            <h3 className="text-white text-xl font-display mb-2">Your Bid is Ready</h3>
            <p className="text-[var(--color-text-light)] text-sm">Download Word, PDF, or copy sections.</p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
