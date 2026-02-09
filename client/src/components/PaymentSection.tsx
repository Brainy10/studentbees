import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { CreditCard, CheckCircle, Loader2, Lock } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const paymentFormSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerEmail: z.string().email("Please enter a valid email"),
  amount: z.string().min(1, "Please enter the amount").refine(
    (val) => !isNaN(parseFloat(val)) && parseFloat(val) > 0,
    "Please enter a valid amount"
  ),
});

type PaymentFormValues = z.infer<typeof paymentFormSchema>;

export default function PaymentSection() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentFormSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      amount: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: PaymentFormValues) => {
      const res = await apiRequest("POST", "/api/payments", {
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        amountCents: Math.round(parseFloat(data.amount) * 100),
      });
      return res.json();
    },
    onSuccess: (data: { url?: string }) => {
      if (data.url) {
        window.location.href = data.url;
      } else {
        setSubmitted(true);
      }
    },
    onError: (error: Error) => {
      toast({
        title: "Payment error",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  if (submitted) {
    return (
      <Card className="p-8 text-center" data-testid="payment-success">
        <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
        </div>
        <h3 className="text-2xl font-serif font-bold text-foreground mb-3">Payment Recorded!</h3>
        <p className="text-muted-foreground leading-relaxed max-w-md mx-auto">
          Your payment has been submitted. We'll send a confirmation to your email shortly.
        </p>
        <Button className="mt-8" onClick={() => setSubmitted(false)} data-testid="button-make-another-payment">
          Make Another Payment
        </Button>
      </Card>
    );
  }

  return (
    <Card className="p-6 sm:p-8" data-testid="form-payment">
      <div className="flex items-center gap-3 mb-2">
        <CreditCard className="w-6 h-6 text-primary" />
        <h3 className="text-2xl font-serif font-bold text-foreground">Make a Payment</h3>
      </div>
      <p className="text-muted-foreground mb-8">
        After your consultation, enter the quoted amount below to pay securely with a credit or debit card.
      </p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit((data) => mutation.mutate(data))} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="customerName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Your name" {...field} data-testid="input-payment-name" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="customerEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="you@email.com" {...field} data-testid="input-payment-email" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Amount Due ($)</FormLabel>
                <FormControl>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">$</span>
                    <Input
                      placeholder="0.00"
                      className="pl-8"
                      {...field}
                      data-testid="input-payment-amount"
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full" disabled={mutation.isPending} data-testid="button-submit-payment">
            {mutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              "Pay Now"
            )}
          </Button>

          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Lock className="w-4 h-4" />
            <span>Secured with Stripe. Your card details are never stored on our servers.</span>
          </div>
        </form>
      </Form>
    </Card>
  );
}
