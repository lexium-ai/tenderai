"use client";

import { usePathname } from "next/navigation";
import { Bell, Search, Menu } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

export function AppHeader() {
  const pathname = usePathname();
  const { signOut } = useAuth();

  // Simple logic to get a title from pathname
  let pageTitle = "Dashboard";
  if (pathname.includes("/tenders/new")) pageTitle = "New Tender";
  else if (pathname.includes("/tenders")) pageTitle = "My Tenders";
  else if (pathname.includes("/profile")) pageTitle = "Company Profile";
  else if (pathname.includes("/team")) pageTitle = "Team Management";
  else if (pathname.includes("/billing")) pageTitle = "Billing & Subscription";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[var(--color-border)] bg-white px-4 md:px-8 shadow-sm">
      <div className="flex items-center gap-4">
        {/* Mobile menu button (would trigger a sheet in a full implementation) */}
        <button className="md:hidden text-[var(--color-text-muted)] hover:text-[var(--color-navy)]">
          <Menu className="h-6 w-6" />
        </button>
        <h1 className="font-display text-2xl text-[var(--color-navy)] tracking-tight">
          {pageTitle}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden md:block w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-[var(--color-text-light)]" />
          <input
            type="text"
            placeholder="Search tenders..."
            className="h-9 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] pl-9 pr-4 text-sm placeholder:text-[var(--color-text-light)] focus:border-[var(--color-amber)] focus:outline-none focus:ring-1 focus:ring-[var(--color-amber)]"
          />
        </div>

        <button className="relative p-2 text-[var(--color-text-muted)] hover:text-[var(--color-navy)] transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[var(--color-error)] border border-white"></span>
        </button>

        <button 
          onClick={signOut}
          className="text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-error)] transition-colors"
        >
          Sign Out
        </button>
      </div>
    </header>
  );
}
