"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { 
  Hammer, 
  LayoutDashboard, 
  FolderOpen, 
  PlusCircle, 
  Building2, 
  FileBox, 
  Users, 
  CreditCard, 
  HelpCircle 
} from "lucide-react";

export function Sidebar() {
  const pathname = usePathname();
  const { user, org } = useAuth();

  const navItems = [
    { label: "Bid Centre", href: "/dashboard", icon: LayoutDashboard },
    { label: "My Tenders", href: "/tenders", icon: FolderOpen },
    { label: "New Tender", href: "/tenders/new", icon: PlusCircle },
    { label: "Company Profile", href: "/profile", icon: Building2 },
    { label: "Documents", href: "/documents", icon: FileBox },
    { label: "Team", href: "/team", icon: Users },
    { label: "Billing", href: "/billing", icon: CreditCard },
  ];

  return (
    <div className="flex h-full w-64 flex-col bg-[var(--color-navy-dark)] text-white/90 border-r border-[var(--color-border-dark)]">
      {/* Brand */}
      <div className="flex h-16 items-center gap-2 px-6 border-b border-[var(--color-border-dark)]">
        <div className="flex h-8 w-8 items-center justify-center rounded bg-[var(--color-copper)] text-white">
          <Hammer className="h-5 w-5" />
        </div>
        <span className="font-display text-2xl font-bold tracking-tight text-white">
          TenderAI
        </span>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-[var(--color-copper)]/20 text-[var(--color-copper-light)]"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <item.icon className={`h-5 w-5 ${isActive ? "text-[var(--color-copper)]" : ""}`} />
              {item.label}
            </Link>
          );
        })}
      </div>

      {/* Bottom Area */}
      <div className="p-4 border-t border-[var(--color-border-dark)] space-y-4">
        <Link
          href="/help"
          className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-white/70 hover:bg-white/5 hover:text-white transition-colors"
        >
          <HelpCircle className="h-5 w-5" />
          Help & Support
        </Link>
        
        {/* User Card */}
        <div className="flex items-center gap-3 rounded-md bg-[var(--color-navy)] p-3 border border-[var(--color-border-dark)]">
          <Image
            src={user?.imageUrl ?? ''}
            alt={user?.firstName ?? 'User'}
            width={40}
            height={40}
            className="rounded bg-[var(--color-surface-dark)]"
          />
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-semibold truncate">{org?.name}</span>
            <span className="text-xs text-[var(--color-text-light)] truncate">{user?.email}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
