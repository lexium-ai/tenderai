import { HardHat, Wrench, Zap, Paintbrush, Droplets, Building2 } from "lucide-react";

export function SocialProof() {
  const trades = [
    { icon: Building2, name: "Construction" },
    { icon: Wrench, name: "Plumbing" },
    { icon: Zap, name: "Electrical" },
    { icon: Paintbrush, name: "Commercial Cleaning" },
    { icon: Droplets, name: "HVAC" },
    { icon: HardHat, name: "Civil Works" },
  ];

  return (
    <section className="border-y border-[var(--color-border-dark)] bg-[var(--color-navy-dark)] py-12">
      <div className="container mx-auto px-4 md:px-8">
        <p className="text-center font-display text-2xl text-white mb-10">
          Contractors using TenderAI have won <span className="text-[var(--color-amber)]">$2.4M+</span> in contracts this quarter
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {trades.map((trade, idx) => (
            <div key={idx} className="flex items-center gap-3 text-white">
              <trade.icon className="h-6 w-6 text-[var(--color-copper)]" />
              <span className="font-semibold text-sm tracking-wide uppercase">{trade.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
