import Link from "next/link";
import { Hammer } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[var(--color-navy-dark)] text-white/80 py-16 border-t border-[var(--color-border-dark)]">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity w-fit">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-[var(--color-copper)] text-white">
                <Hammer className="h-5 w-5" />
              </div>
              <span className="font-display text-2xl font-bold tracking-tight text-white">
                TenderAI
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-white/60">
              Win More Contracts. Stop Drowning in Paperwork. Built for contractors.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[var(--color-success)]"></div>
              <span className="text-xs text-white/60">SOC 2 in progress</span>
            </div>
          </div>

          {/* Product */}
          <div className="flex flex-col gap-3 text-sm">
            <h3 className="font-semibold text-white mb-2 tracking-wider uppercase text-xs">Product</h3>
            <Link href="#features" className="hover:text-[var(--color-amber)] transition-colors">Features</Link>
            <Link href="#pricing" className="hover:text-[var(--color-amber)] transition-colors">Pricing</Link>
            <Link href="#how-it-works" className="hover:text-[var(--color-amber)] transition-colors">How it Works</Link>
            <Link href="/security" className="hover:text-[var(--color-amber)] transition-colors">Security</Link>
          </div>

          {/* Resources */}
          <div className="flex flex-col gap-3 text-sm">
            <h3 className="font-semibold text-white mb-2 tracking-wider uppercase text-xs">Resources</h3>
            <Link href="/blog" className="hover:text-[var(--color-amber)] transition-colors">Contractor Blog</Link>
            <Link href="/templates" className="hover:text-[var(--color-amber)] transition-colors">Tender Templates</Link>
            <Link href="/guides" className="hover:text-[var(--color-amber)] transition-colors">Win Rate Guides</Link>
            <Link href="/help" className="hover:text-[var(--color-amber)] transition-colors">Help Center</Link>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-3 text-sm">
            <h3 className="font-semibold text-white mb-2 tracking-wider uppercase text-xs">Company</h3>
            <Link href="/about" className="hover:text-[var(--color-amber)] transition-colors">About Us</Link>
            <Link href="/contact" className="hover:text-[var(--color-amber)] transition-colors">Contact</Link>
            <Link href="/privacy" className="hover:text-[var(--color-amber)] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[var(--color-amber)] transition-colors">Terms of Service</Link>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} TenderAI. All rights reserved.</p>
          <p>Designed for the trade.</p>
        </div>
      </div>
    </footer>
  );
}
