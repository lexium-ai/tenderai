import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
  const faqs = [
    {
      question: "Is my company data and pricing secure?",
      answer: "Absolutely. We use enterprise-grade encryption for all data at rest and in transit. Your pricing, projects, and documents are stored in a private, isolated vault. We never use your data to train our AI models or share it with other contractors."
    },
    {
      question: "What types of tenders does TenderAI work with?",
      answer: "TenderAI is optimized for trade contractors (construction, plumbing, electrical, HVAC, cleaning, landscaping). It works exceptionally well with government RFPs, local council tenders, and private commercial bids. Just upload the PDF, and it handles the rest."
    },
    {
      question: "Is the AI-generated content accurate?",
      answer: "Yes, because it strictly uses the evidence you provide in your Company Profile Vault. We instruct the AI to never fabricate claims. If you haven't uploaded an ISO certificate, it won't claim you have one. It acts as a professional writer using your facts."
    },
    {
      question: "Can I edit the responses before submitting?",
      answer: "Yes. TenderAI drafts the response, but you have full control. Our split-pane editor lets you review the original RFP side-by-side with the drafted response, making it easy to tweak wording, adjust pricing, or add specific details."
    },
    {
      question: "Do I still need to read the tender document?",
      answer: "TenderAI extracts all the key requirements, deadlines, and scoring criteria for you, saving hours of reading. However, we always recommend a final review of the core requirements to ensure you're comfortable with the commercial terms before bidding."
    },
    {
      question: "How long does it take to generate a bid?",
      answer: "Depending on the size of the tender, TenderAI typically drafts a complete, compliant response in 5 to 15 minutes. This turns a multi-day administrative headache into a quick review task."
    },
    {
      question: "Can I try it before paying?",
      answer: "Yes. Our Starter plan includes a free trial so you can run a real tender through the system and see the quality of the output before committing."
    },
    {
      question: "What formats can I export to?",
      answer: "You can download your finished response as a beautifully formatted PDF, a Microsoft Word document (.docx) ready for further editing, or copy individual sections directly to your clipboard to paste into an online portal."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-white border-t border-[var(--color-border)]">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl text-[var(--color-navy)] mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-[var(--color-text-muted)]">
            Everything you need to know about using TenderAI for your bids.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-lg text-[var(--color-navy)]">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-[var(--color-text-muted)] leading-relaxed text-base">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
