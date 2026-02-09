import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { Link } from "wouter";

export default function PaymentSuccess() {
  const [status, setStatus] = useState<"loading" | "paid" | "error">("loading");
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get("session_id");

    if (!sessionId) {
      setStatus("error");
      return;
    }

    fetch(`/api/payments/verify?session_id=${encodeURIComponent(sessionId)}`)
      .then((res) => {
        if (!res.ok) throw new Error("Verification failed");
        return res.json();
      })
      .then((data) => {
        if (data.status === "paid") {
          setStatus("paid");
          setEmail(data.customerEmail);
        } else {
          setStatus("error");
        }
      })
      .catch(() => {
        setStatus("error");
      });
  }, []);

  if (status === "loading") {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-4" data-testid="page-payment-verifying">
        <Card className="w-full max-w-md p-8 text-center">
          <Loader2 className="w-10 h-10 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Verifying your payment...</p>
        </Card>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-4" data-testid="page-payment-error">
        <Card className="w-full max-w-md p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-8 h-8 text-destructive" />
          </div>
          <h1 className="text-2xl font-serif font-bold text-foreground mb-3" data-testid="text-payment-error-title">
            Payment Not Confirmed
          </h1>
          <p className="text-muted-foreground leading-relaxed mb-8">
            We couldn't verify this payment. If you believe this is an error, please contact us and we'll sort it out.
          </p>
          <Link href="/">
            <Button data-testid="button-back-home-error">Back to Home</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-4" data-testid="page-payment-success">
      <Card className="w-full max-w-md p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
        </div>
        <h1 className="text-2xl font-serif font-bold text-foreground mb-3" data-testid="text-payment-success-title">
          Payment Successful!
        </h1>
        <p className="text-muted-foreground leading-relaxed mb-8">
          Thank you for your payment.
          {email && <> A confirmation has been sent to <span className="font-medium text-foreground">{email}</span>.</>}
          {" "}Your Student Bee will be in touch!
        </p>
        <Link href="/">
          <Button data-testid="button-back-home">Back to Home</Button>
        </Link>
      </Card>
    </div>
  );
}
