"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: "Starter",
      description: "Perfect for small trades bidding occasionally.",
      priceMonthly: 49,
      priceAnnual: 39,
      features: [
        "5 Tenders per month",
        "Smart RFP Parsing",
        "Company Profile Vault",
        "Standard Export (PDF, Word)",
        "Email Support",
      ],
      highlighted: false,
      buttonText: "Start Free Trial",
    },
    {
      name: "Growth",
      description: "For growing contractors scaling their win rate.",
      priceMonthly: 99,
      priceAnnual: 79,
      features: [
        "20 Tenders per month",
        "Everything in Starter",
        "Compliance Checker",
        "Team Collaboration (3 seats)",
        "Pricing Table Generator",
        "Priority Support",
      ],
      highlighted: true,
      buttonText: "Get Started",
    },
    {
      name: "Pro",
      description: "For established firms dominating the market.",
      priceMonthly: 199,
      priceAnnual: 159,
      features: [
        "Unlimited Tenders",
        "Everything in Growth",
        "White-label Output",
        "Unlimited Team Seats",
        "Custom Response Templates",
        "Dedicated Account Manager",
      ],
      highlighted: false,
      buttonText: "Contact Sales",
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-[var(--color-surface)]">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-4xl text-[var(--color-navy)] mb-4">Clear Pricing for Clear ROI</h2>
          <p className="text-lg text-[var(--color-text-muted)] mb-8">
            Winning one contract pays for years of TenderAI. Start for free, upgrade when you need more.
          </p>
          
          <div className="flex items-center justify-center gap-3">
            <span className={`text-sm font-medium ${!isAnnual ? 'text-[var(--color-navy)]' : 'text-[var(--color-text-muted)]'}`}>Monthly</span>
            <button 
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--color-copper)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--color-amber)] focus:ring-offset-2"
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isAnnual ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
            <span className={`text-sm font-medium flex items-center gap-2 ${isAnnual ? 'text-[var(--color-navy)]' : 'text-[var(--color-text-muted)]'}`}>
              Annually <span className="text-[10px] uppercase tracking-wider bg-[var(--color-success)]/10 text-[var(--color-success-light)] font-bold px-2 py-0.5 rounded text-[var(--color-success)] border border-[var(--color-success)]/20">Save 20%</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <div 
              key={idx} 
              className={`relative flex flex-col p-8 rounded-lg bg-white border ${plan.highlighted ? 'border-[var(--color-amber)] shadow-elevated ring-1 ring-[var(--color-amber)]' : 'border-[var(--color-border)] shadow-sm'}`}
            >
              {plan.highlighted && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-[var(--color-amber)] text-[var(--color-navy)] text-xs font-bold uppercase tracking-widest py-1 px-3 rounded-sm">Most Popular</span>
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-bold text-[var(--color-navy)] mb-2">{plan.name}</h3>
                <p className="text-sm text-[var(--color-text-muted)] h-10">{plan.description}</p>
              </div>
              
              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-display text-[var(--color-navy)]">${isAnnual ? plan.priceAnnual : plan.priceMonthly}</span>
                  <span className="text-[var(--color-text-muted)] font-medium">/mo</span>
                </div>
                {isAnnual && <p className="text-sm text-[var(--color-success)] mt-1">Billed annually</p>}
              </div>
              
              <ul className="mb-8 space-y-4 flex-1">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-[var(--color-amber)] shrink-0" />
                    <span className="text-sm text-[var(--color-text-primary)]">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                variant={plan.highlighted ? "default" : "outline"} 
                className="w-full"
                size="lg"
              >
                {plan.buttonText}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
