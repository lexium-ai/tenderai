import { Bot, ShieldCheck, ClipboardCheck, Edit3, LayoutDashboard, Users, Calculator, Download } from "lucide-react";

export function Features() {
  const features = [
    {
      title: "Smart RFP Parser",
      description: "Understands complex tender language, scoring criteria, and mandatory requirements automatically.",
      icon: Bot
    },
    {
      title: "Company Profile Vault",
      description: "Store your certifications, past projects, team bios, and insurance docs once. Used in every bid forever.",
      icon: ShieldCheck
    },
    {
      title: "Compliance Checker",
      description: "Flags every mandatory requirement and tells you if your profile is missing anything before you submit.",
      icon: ClipboardCheck
    },
    {
      title: "Section-by-Section Editor",
      description: "Edit any AI-generated section inline. Changes are remembered for future tenders.",
      icon: Edit3
    },
    {
      title: "Multi-Tender Dashboard",
      description: "Track every active bid — deadlines, status, win rate — in one place.",
      icon: LayoutDashboard
    },
    {
      title: "Team Collaboration",
      description: "Assign sections to team members. Leave comments. Track who changed what.",
      icon: Users
    },
    {
      title: "Pricing Table Generator",
      description: "Input your rates, AI formats them into the exact table the tender requires.",
      icon: Calculator
    },
    {
      title: "Export Engine",
      description: "Download as Word, PDF, or copy individual sections. Formatted exactly as the tender specifies.",
      icon: Download
    }
  ];

  return (
    <section id="features" className="py-24 bg-white bg-blueprint-grid-light bg-paper-texture">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-4xl text-[var(--color-navy)] mb-4">Everything You Need to Win</h2>
          <p className="text-lg text-[var(--color-text-muted)]">
            Stop starting from a blank page. TenderAI handles the heavy lifting so you can focus on pricing and strategy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <div key={idx} className="group relative bg-white p-6 rounded-lg border border-[var(--color-border)] shadow-sm hover:shadow-elevated hover:border-[var(--color-copper)]/50 transition-all duration-300">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-copper)] group-hover:bg-[var(--color-copper)] group-hover:text-white transition-colors">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-semibold text-lg text-[var(--color-navy)]">{feature.title}</h3>
              <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
