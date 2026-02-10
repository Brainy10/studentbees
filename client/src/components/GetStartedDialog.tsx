import { createContext, useContext, useState, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import RequestHelpForm from "./RequestHelpForm";
import PaymentSection from "./PaymentSection";

interface GetStartedContextType {
  open: boolean;
  setOpen: (open: boolean) => void;
  openDialog: (tab?: "request-help" | "payment") => void;
}

const GetStartedContext = createContext<GetStartedContextType>({
  open: false,
  setOpen: () => {},
  openDialog: () => {},
});

export function useGetStartedDialog() {
  return useContext(GetStartedContext);
}

export function GetStartedProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [defaultTab, setDefaultTab] = useState<"request-help" | "payment">("request-help");

  const openDialog = useCallback((tab: "request-help" | "payment" = "request-help") => {
    setDefaultTab(tab);
    setOpen(true);
  }, []);

  return (
    <GetStartedContext.Provider value={{ open, setOpen, openDialog }}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="dialog-get-started">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">Get Started with Student Bees</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Request a service or make a payment.
            </DialogDescription>
          </DialogHeader>
          <Tabs defaultValue={defaultTab} key={defaultTab} className="w-full mt-2">
            <TabsList className="grid w-full grid-cols-2 mb-6" data-testid="tabs-get-started">
              <TabsTrigger value="request-help" data-testid="tab-dialog-request-help">Request Service</TabsTrigger>
              <TabsTrigger value="payment" data-testid="tab-dialog-payment">Pay</TabsTrigger>
            </TabsList>
            <TabsContent value="request-help">
              <RequestHelpForm />
            </TabsContent>
            <TabsContent value="payment">
              <PaymentSection />
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
    </GetStartedContext.Provider>
  );
}
