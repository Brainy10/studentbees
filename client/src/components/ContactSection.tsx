import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import RequestHelpForm from "./RequestHelpForm";
import BecomeABeeForm from "./BecomeABeeForm";
import PaymentSection from "./PaymentSection";

export default function ContactSection() {
  const [activeTab, setActiveTab] = useState("request-help");

  return (
    <section id="contact" className="py-20 md:py-28 bg-muted/40" data-testid="section-contact">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground" data-testid="text-contact-title">
            Get Started
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Whether you need help or want to become a helper, we'd love to hear from you.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8" data-testid="tabs-contact">
            <TabsTrigger value="request-help" data-testid="tab-request-help">Request Help</TabsTrigger>
            <TabsTrigger value="become-a-bee" id="become-a-bee" data-testid="tab-become-a-bee">Join Us</TabsTrigger>
            <TabsTrigger value="payment" data-testid="tab-payment">Pay</TabsTrigger>
          </TabsList>

          <TabsContent value="request-help">
            <RequestHelpForm />
          </TabsContent>

          <TabsContent value="become-a-bee">
            <BecomeABeeForm />
          </TabsContent>

          <TabsContent value="payment">
            <PaymentSection />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
