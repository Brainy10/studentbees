import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, Loader2 } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

const helpRequestFormSchema = z.object({
  whoIsBooking: z.string().min(1, "Please select who is booking"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email").or(z.literal("")),
  city: z.string().min(2, "Please enter your city or neighborhood"),
  taskCategory: z.string().min(1, "Please select a task category"),
  details: z.string().optional(),
  preferredTimes: z.string().optional(),
  urgency: z.string().min(1, "Please select urgency"),
});

type HelpRequestFormValues = z.infer<typeof helpRequestFormSchema>;

const taskCategories = [
  "Yardwork",
  "Light Housekeeping",
  "Tech Help",
  "Errands",
  "Moving Small Items",
  "Friendly Check-ins",
  "Other",
];

export default function RequestHelpForm() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<HelpRequestFormValues>({
    resolver: zodResolver(helpRequestFormSchema),
    defaultValues: {
      whoIsBooking: "",
      name: "",
      phone: "",
      email: "",
      city: "",
      taskCategory: "",
      details: "",
      preferredTimes: "",
      urgency: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: HelpRequestFormValues) => {
      const res = await apiRequest("POST", "/api/help-requests", data);
      return res.json();
    },
    onSuccess: () => {
      setSubmitted(true);
    },
    onError: (error: Error) => {
      toast({
        title: "Something went wrong",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  if (submitted) {
    return (
      <Card className="p-8 text-center" data-testid="help-request-success">
        <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
        </div>
        <h3 className="text-2xl font-serif font-bold text-foreground mb-3">Request Received!</h3>
        <p className="text-muted-foreground leading-relaxed max-w-md mx-auto mb-6">
          Thank you for reaching out. Here's what happens next:
        </p>
        <ol className="text-left max-w-sm mx-auto space-y-3 text-muted-foreground">
          <li className="flex gap-3">
            <span className="font-semibold text-primary shrink-0">1.</span>
            We'll review your request within 24 hours.
          </li>
          <li className="flex gap-3">
            <span className="font-semibold text-primary shrink-0">2.</span>
            We'll call or text to confirm details and provide a quote.
          </li>
          <li className="flex gap-3">
            <span className="font-semibold text-primary shrink-0">3.</span>
            Once confirmed, we match you with a Student Bee.
          </li>
        </ol>
        <Button className="mt-8" onClick={() => setSubmitted(false)} data-testid="button-submit-another">
          Submit Another Request
        </Button>
      </Card>
    );
  }

  return (
    <Card className="p-6 sm:p-8" data-testid="form-request-help">
      <h3 className="text-2xl font-serif font-bold text-foreground mb-2">Request Help</h3>
      <p className="text-muted-foreground mb-8">Tell us about the help you need and we'll get back to you within 24 hours.</p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit((data) => mutation.mutate(data))} className="space-y-5">
          <FormField
            control={form.control}
            name="whoIsBooking"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Who is booking?</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger data-testid="select-who-is-booking">
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="senior">I'm a senior requesting help for myself</SelectItem>
                    <SelectItem value="family">I'm booking help for my parent/relative</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Your name" {...field} data-testid="input-name" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input placeholder="(805) 555-1234" {...field} data-testid="input-phone" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email (optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="you@email.com" {...field} data-testid="input-email" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>City / Neighborhood</FormLabel>
                  <FormControl>
                    <Input placeholder="Santa Barbara" {...field} data-testid="input-city" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="taskCategory"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Task Category</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-task-category">
                        <SelectValue placeholder="Select a task..." />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {taskCategories.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="urgency"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Urgency</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-urgency">
                        <SelectValue placeholder="How soon?" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="this-week">This week</SelectItem>
                      <SelectItem value="next-week">Next week</SelectItem>
                      <SelectItem value="flexible">Flexible</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="preferredTimes"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Preferred Days / Times</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Weekday mornings, Saturday afternoons" {...field} data-testid="input-preferred-times" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="details"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Additional Details</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Tell us more about what you need help with..."
                    className="resize-none min-h-[100px]"
                    {...field}
                    data-testid="input-details"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full" disabled={mutation.isPending} data-testid="button-submit-help-request">
            {mutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              "Submit Request"
            )}
          </Button>
        </form>
      </Form>
    </Card>
  );
}
