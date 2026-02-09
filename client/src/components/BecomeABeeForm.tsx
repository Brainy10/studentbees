import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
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

const skillOptions = [
  "Yardwork & Gardening",
  "Housekeeping & Organizing",
  "Tech Support",
  "Errands & Shopping",
  "Moving & Lifting",
  "Companionship & Check-ins",
  "Cooking & Meal Prep",
  "Pet Care",
];

const beeFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  school: z.string().min(2, "Please enter your school"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email"),
  skills: z.array(z.string()).min(1, "Please select at least one skill"),
  availability: z.string().min(1, "Please select your availability"),
  hasTransportation: z.string().min(1, "Please select an option"),
  shortIntro: z.string().min(10, "Please write a brief introduction (at least 10 characters)"),
});

type BeeFormValues = z.infer<typeof beeFormSchema>;

export default function BecomeABeeForm() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<BeeFormValues>({
    resolver: zodResolver(beeFormSchema),
    defaultValues: {
      name: "",
      school: "UCSB",
      phone: "",
      email: "",
      skills: [],
      availability: "",
      hasTransportation: "",
      shortIntro: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: BeeFormValues) => {
      const res = await apiRequest("POST", "/api/student-applications", data);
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
      <Card className="p-8 text-center" data-testid="bee-application-success">
        <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
        </div>
        <h3 className="text-2xl font-serif font-bold text-foreground mb-3">Application Submitted!</h3>
        <p className="text-muted-foreground leading-relaxed max-w-md mx-auto mb-6">
          Welcome to the hive! Here's what happens next:
        </p>
        <ol className="text-left max-w-sm mx-auto space-y-3 text-muted-foreground">
          <li className="flex gap-3">
            <span className="font-semibold text-primary shrink-0">1.</span>
            We'll review your application within 48 hours.
          </li>
          <li className="flex gap-3">
            <span className="font-semibold text-primary shrink-0">2.</span>
            We'll reach out for a brief phone or video interview.
          </li>
          <li className="flex gap-3">
            <span className="font-semibold text-primary shrink-0">3.</span>
            Once approved, you'll receive orientation and your first assignment.
          </li>
        </ol>
        <Button className="mt-8" onClick={() => setSubmitted(false)} data-testid="button-submit-another-app">
          Submit Another Application
        </Button>
      </Card>
    );
  }

  return (
    <Card className="p-6 sm:p-8" data-testid="form-become-a-bee">
      <h3 className="text-2xl font-serif font-bold text-foreground mb-2">Become a Student Bee</h3>
      <p className="text-muted-foreground mb-8">Join our team of student helpers. Earn money, build your resume, and make a real difference.</p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit((data) => mutation.mutate(data))} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Your name" {...field} data-testid="input-bee-name" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="school"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>School</FormLabel>
                  <FormControl>
                    <Input placeholder="UCSB" {...field} data-testid="input-bee-school" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input placeholder="(805) 555-1234" {...field} data-testid="input-bee-phone" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="you@ucsb.edu" {...field} data-testid="input-bee-email" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="skills"
            render={() => (
              <FormItem>
                <FormLabel>Skills (select all that apply)</FormLabel>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                  {skillOptions.map((skill) => (
                    <FormField
                      key={skill}
                      control={form.control}
                      name="skills"
                      render={({ field }) => (
                        <FormItem className="flex items-center gap-3 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(skill)}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange([...field.value, skill])
                                  : field.onChange(field.value?.filter((v: string) => v !== skill));
                              }}
                              data-testid={`checkbox-skill-${skill.toLowerCase().replace(/\s+/g, "-")}`}
                            />
                          </FormControl>
                          <span className="text-sm text-foreground">{skill}</span>
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="availability"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Availability</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-bee-availability">
                        <SelectValue placeholder="When can you work?" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="weekday-mornings">Weekday mornings</SelectItem>
                      <SelectItem value="weekday-afternoons">Weekday afternoons</SelectItem>
                      <SelectItem value="weekday-evenings">Weekday evenings</SelectItem>
                      <SelectItem value="weekends">Weekends</SelectItem>
                      <SelectItem value="flexible">Flexible schedule</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="hasTransportation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Do you have transportation?</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-bee-transportation">
                        <SelectValue placeholder="Select..." />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="yes">Yes</SelectItem>
                      <SelectItem value="no">No</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="shortIntro"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tell us about yourself</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="A brief intro: why you'd be a great Student Bee, any relevant experience, what motivates you..."
                    className="resize-none min-h-[100px]"
                    {...field}
                    data-testid="input-bee-intro"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full" disabled={mutation.isPending} data-testid="button-submit-bee-application">
            {mutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              "Apply Now"
            )}
          </Button>
        </form>
      </Form>
    </Card>
  );
}
