function missing(vars: string[]) {
  return vars.filter((key) => !process.env[key]);
}

export function validateProductionEnv() {
  if (process.env.NODE_ENV !== "production") return;

  const required = ["DATABASE_URL", "SESSION_SECRET", "ADMIN_PASSWORD", "APP_URL"];
  const requiredMissing = missing(required);
  if (requiredMissing.length > 0) {
    throw new Error(
      `Missing required production env vars: ${requiredMissing.join(", ")}`
    );
  }

  const hasStripeEnv =
    Boolean(process.env.STRIPE_SECRET_KEY) &&
    Boolean(process.env.STRIPE_PUBLISHABLE_KEY);
  const hasReplitStripeEnv =
    Boolean(process.env.REPLIT_CONNECTORS_HOSTNAME) &&
    (Boolean(process.env.REPL_IDENTITY) || Boolean(process.env.WEB_REPL_RENEWAL));

  if (!hasStripeEnv && !hasReplitStripeEnv) {
    throw new Error(
      "Stripe credentials are not configured. Set STRIPE_SECRET_KEY and STRIPE_PUBLISHABLE_KEY."
    );
  }
}
