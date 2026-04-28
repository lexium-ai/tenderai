import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Hammer } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--color-border-dark)] bg-[var(--color-navy)] text-white/90 backdrop-blur supports-[backdrop-filter]:bg-[var(--color-navy)]/80">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
        <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-90">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-[var(--color-copper)] text-white">
            <Hammer className="h-5 w-5" />
          </div>
          <span className="font-display text-2xl font-bold tracking-tight text-white">
            TenderAI
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="#features" className="hover:text-[var(--color-amber)] transition-colors">
            Features
          </Link>
          <Link href="#how-it-works" className="hover:text-[var(--color-amber)] transition-colors">
            How It Works
          </Link>
          <Link href="#pricing" className="hover:text-[var(--color-amber)] transition-colors">
            Pricing
          </Link>
          <Link href="#faq" className="hover:text-[var(--color-amber)] transition-colors">
            FAQ
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="hidden md:block text-sm font-medium hover:text-white text-white/80 transition-colors">
            Sign In
          </Link>
          <Button asChild variant="default" className="font-semibold text-navy">
            <Link href="/dashboard">Get Started</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
