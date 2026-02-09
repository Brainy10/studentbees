import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQItem {
  question: string;
  answer: string;
}

const generalFAQs: FAQItem[] = [
  {
    question: "What is Student Bees?",
    answer: "Student Bees connects seniors and busy families with vetted, reliable college students who can help with everyday tasks like yardwork, errands, tech support, and light housekeeping.",
  },
  {
    question: "How much does it cost?",
    answer: "Pricing depends on the type and duration of the task. After you submit a help request, we'll provide a clear quote before any work begins. No hidden fees.",
  },
  {
    question: "What is a Task Bundle?",
    answer: "A Task Bundle lets you combine multiple services into a single visit — for example, yardwork plus light housekeeping. Bundles are priced lower than booking each service separately, so you save money while getting more done in one visit.",
  },
  {
    question: "Are the students background-checked?",
    answer: "Every Student Bee goes through an interview, identity verification, and reference review. Formal background checks are available upon request for an additional fee.",
  },
  {
    question: "What areas do you serve?",
    answer: "We currently serve Santa Barbara, Goleta, Isla Vista, Montecito, and Carpinteria. We're expanding soon\u2014sign up to be notified when we reach your area.",
  },
  {
    question: "Can I request the same student every time?",
    answer: "Absolutely! If you have a Student Bee you love working with, we'll do our best to schedule them for repeat visits.",
  },
  {
    question: "What if I'm not satisfied with the service?",
    answer: "We follow up after every visit. If something didn't go right, let us know and we'll make it right\u2014whether that means sending another student or issuing a credit.",
  },
  {
    question: "How do I pay?",
    answer: "After your consultation, we'll let you know the total amount. You can pay securely online with a credit or debit card through our payment section on this site.",
  },
  {
    question: "Is this available on weekends?",
    answer: "Yes! Many of our Student Bees are available evenings and weekends. Just let us know your preferred time when you request help.",
  },
];

const seniorFAQs: FAQItem[] = [
  {
    question: "Is this safe for someone living alone?",
    answer: "Safety is our top priority. All students are vetted, trained in senior-friendly communication, and we follow up after every visit. You can also have a family member listed as an emergency contact.",
  },
  {
    question: "I'm not comfortable with technology. Can I call instead?",
    answer: "Of course! You can fill out the form on this site or have a family member do it for you. We'll call you to confirm the details and schedule.",
  },
  {
    question: "What if I need help regularly?",
    answer: "We love recurring visits! Many seniors have a weekly or bi-weekly Student Bee. Just let us know your preferred schedule.",
  },
  ...generalFAQs.slice(1, 5),
  {
    question: "What tasks are NOT included?",
    answer: "We do not provide medical care, heavy construction, or professional trade services. Our students help with everyday household and outdoor tasks only.",
  },
];

const familyFAQs: FAQItem[] = [
  {
    question: "Can I arrange help for my parent remotely?",
    answer: "Yes! Many of our clients are adult children who book services for their parents. Just select 'Family booking for parent' when you submit the form, and we'll coordinate directly with your parent.",
  },
  {
    question: "Will I receive updates after each visit?",
    answer: "We follow up after every visit with a satisfaction check. If you'd like to be notified as well, just let us know when booking.",
  },
  {
    question: "Can I meet the Student Bee before my parent does?",
    answer: "Absolutely. We can arrange a brief introductory call or video chat so you feel comfortable with the student we've matched.",
  },
  ...generalFAQs.slice(1, 5),
  {
    question: "How quickly can you send someone?",
    answer: "For urgent requests, we can often match you within 24-48 hours. For flexible timing, we'll find the best fit within a few days.",
  },
];

interface FAQSectionProps {
  audience?: "general" | "seniors" | "families";
}

export default function FAQSection({ audience = "general" }: FAQSectionProps) {
  const faqs = audience === "seniors" ? seniorFAQs : audience === "families" ? familyFAQs : generalFAQs;

  return (
    <section id="faq" className="py-24 md:py-32" data-testid="section-faq">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-primary" data-testid="label-faq">
            FAQ
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-foreground" data-testid="text-faq-title">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Have questions? We've got answers.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`faq-${index}`} className="border rounded-md px-6" data-testid={`faq-item-${index}`}>
              <AccordionTrigger className="text-left text-base font-medium py-5" data-testid={`faq-trigger-${index}`}>
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-5" data-testid={`faq-content-${index}`}>
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
