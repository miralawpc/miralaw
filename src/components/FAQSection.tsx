import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Police have contacted me for an interview. What should I do?",
    answer: "Do not provide a statement or surrender yourself without legal counsel. Your right to silence is your most powerful protection. Contact us immediately. We will intervene to manage all communication with investigators and, if necessary, negotiate the terms of your surrender."
  },
  {
    question: "Are you available 24/7 for emergencies?",
    answer: "Yes. Arrests don't happen on a schedule. We are available 24/7 to provide immediate legal assistance when you need it most."
  },
  {
    question: "What areas of Ontario do you serve?",
    answer: "Toronto, Brampton, Mississauga, Newmarket, Oshawa, Hamilton, and remote jurisdictions across Ontario. We travel to where our clients need us."
  },
  {
    question: "Will I get a criminal record?",
    answer: "Our primary goal is to avoid a criminal record. We fight for withdrawals, acquittals, or discharges to protect your future."
  },
  {
    question: "Do I need to attend court personally?",
    answer: "In most cases, we can appear on your behalf for routine dates, minimizing disruption to your work and personal life."
  }
];

const FAQSection = () => {
  return (
    <section id="faq-section" className="section-padding bg-card">
      <div className="container-luxury px-4 sm:px-6 md:px-8 max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <p className="text-xs sm:text-sm font-medium text-primary tracking-widest uppercase mb-3 sm:mb-4">
            Our Approach
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground">
            Legal Insights
          </h2>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="space-y-3 sm:space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="bg-background border border-border rounded-sm px-4 sm:px-6 data-[state=open]:border-primary transition-colors"
            >
              <AccordionTrigger className="text-left font-heading text-sm sm:text-base md:text-lg font-medium text-foreground hover:text-primary py-4 sm:py-6 hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm sm:text-base text-muted-foreground leading-relaxed pb-4 sm:pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
