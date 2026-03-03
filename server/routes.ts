import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertHelpRequestSchema, insertStudentApplicationSchema } from "@shared/schema";
import { z } from "zod";
import session from "express-session";
import { getUncachableStripeClient, getStripePublishableKey } from "./stripeClient";
import connectPgSimple from "connect-pg-simple";
import { pool } from "./db";

declare module "express-session" {
  interface SessionData {
    isAdmin?: boolean;
  }
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.session && req.session.isAdmin) {
    next();
  } else {
    res.status(401).json({ message: "Unauthorized" });
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  const isProduction = process.env.NODE_ENV === "production";
  const sessionSecret =
    process.env.SESSION_SECRET ||
    (!isProduction ? "student-bees-dev-session-secret" : undefined);
  if (!sessionSecret) {
    throw new Error("SESSION_SECRET must be set in production");
  }

  const PgStore = connectPgSimple(session);

  app.use(
    session({
      store: new PgStore({
        pool,
        tableName: "user_sessions",
        createTableIfMissing: true,
      }),
      secret: sessionSecret,
      resave: false,
      saveUninitialized: false,
      cookie: {
        maxAge: 24 * 60 * 60 * 1000,
        httpOnly: true,
        secure: isProduction,
        sameSite: "lax",
      },
    })
  );

  app.post("/api/help-requests", async (req, res) => {
    try {
      const parsed = insertHelpRequestSchema.parse(req.body);
      const result = await storage.createHelpRequest(parsed);
      res.json(result);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Validation error", errors: error.errors });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.post("/api/student-applications", async (req, res) => {
    try {
      const parsed = insertStudentApplicationSchema.parse(req.body);
      const result = await storage.createStudentApplication(parsed);
      res.json(result);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Validation error", errors: error.errors });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.post("/api/payments", async (req, res) => {
    try {
      const { customerName, customerEmail, amountCents } = req.body;

      if (!customerName || !customerEmail || !amountCents || amountCents <= 0) {
        return res.status(400).json({ message: "Invalid payment data" });
      }

      const payment = await storage.createPayment({
        customerName,
        customerEmail,
        amountCents,
        status: "pending",
      });

      const stripe = await getUncachableStripeClient();

      const baseUrl = `${req.protocol}://${req.get("host")}`;

      const checkoutSession = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        customer_email: customerEmail,
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name: "Student Bees Service",
                description: `Service payment for ${customerName}`,
              },
              unit_amount: amountCents,
            },
            quantity: 1,
          },
        ],
        mode: "payment",
        success_url: `${baseUrl}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${baseUrl}/#contact`,
        metadata: {
          paymentId: payment.id.toString(),
        },
      });

      await storage.updatePaymentStatus(
        payment.id,
        "checkout_created",
        checkoutSession.payment_intent as string
      );

      res.json({ url: checkoutSession.url });
    } catch (error: any) {
      console.error("Payment error:", error);
      res.status(500).json({ message: error.message || "Payment processing error" });
    }
  });

  app.get("/api/payments/verify", async (req, res) => {
    try {
      const sessionId = req.query.session_id as string;
      if (!sessionId) {
        return res.status(400).json({ message: "Missing session_id" });
      }

      const stripe = await getUncachableStripeClient();
      const session = await stripe.checkout.sessions.retrieve(sessionId);

      if (session.payment_status === "paid" && session.metadata?.paymentId) {
        const paymentId = parseInt(session.metadata.paymentId, 10);
        await storage.updatePaymentStatus(
          paymentId,
          "paid",
          session.payment_intent as string
        );
      }

      res.json({
        status: session.payment_status,
        customerEmail: session.customer_email,
      });
    } catch (error: any) {
      console.error("Payment verification error:", error);
      res.status(500).json({ message: "Could not verify payment" });
    }
  });

  app.get("/api/stripe/publishable-key", async (_req, res) => {
    try {
      const key = await getStripePublishableKey();
      res.json({ publishableKey: key });
    } catch (error) {
      res.status(500).json({ message: "Could not retrieve Stripe key" });
    }
  });

  app.get("/api/admin/me", requireAdmin, (_req, res) => {
    res.json({ authenticated: true });
  });

  app.post("/api/admin/login", async (req, res) => {
    const { password } = req.body;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminPassword) {
      return res.status(500).json({ message: "Admin password not configured" });
    }

    if (password === adminPassword) {
      req.session.isAdmin = true;
      res.json({ success: true });
    } else {
      res.status(401).json({ message: "Invalid password" });
    }
  });

  app.post("/api/admin/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "Logout failed" });
      }
      res.json({ success: true });
    });
  });

  app.get("/api/admin/help-requests", requireAdmin, async (_req, res) => {
    try {
      const results = await storage.getHelpRequests();
      res.json(results);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/admin/student-applications", requireAdmin, async (_req, res) => {
    try {
      const results = await storage.getStudentApplications();
      res.json(results);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/admin/payments", requireAdmin, async (_req, res) => {
    try {
      const results = await storage.getPayments();
      res.json(results);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  return httpServer;
}
