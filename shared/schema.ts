import { sql } from "drizzle-orm";
import { pgTable, text, varchar, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const helpRequests = pgTable("help_requests", {
  id: serial("id").primaryKey(),
  whoIsBooking: text("who_is_booking").notNull(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  city: text("city").notNull(),
  taskCategories: text("task_categories").array().notNull(),
  details: text("details"),
  preferredTimes: text("preferred_times"),
  urgency: text("urgency").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const studentApplications = pgTable("student_applications", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  school: text("school").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  skills: text("skills").array().notNull(),
  availability: text("availability").notNull(),
  hasTransportation: text("has_transportation").notNull(),
  shortIntro: text("short_intro").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const payments = pgTable("payments", {
  id: serial("id").primaryKey(),
  customerName: text("customer_name").notNull(),
  customerEmail: text("customer_email").notNull(),
  amountCents: integer("amount_cents").notNull(),
  stripePaymentIntentId: text("stripe_payment_intent_id"),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertHelpRequestSchema = createInsertSchema(helpRequests).omit({
  id: true,
  createdAt: true,
});

export const insertStudentApplicationSchema = createInsertSchema(studentApplications).omit({
  id: true,
  createdAt: true,
});

export const insertPaymentSchema = createInsertSchema(payments).omit({
  id: true,
  createdAt: true,
});

export type HelpRequest = typeof helpRequests.$inferSelect;
export type InsertHelpRequest = z.infer<typeof insertHelpRequestSchema>;

export type StudentApplication = typeof studentApplications.$inferSelect;
export type InsertStudentApplication = z.infer<typeof insertStudentApplicationSchema>;

export type Payment = typeof payments.$inferSelect;
export type InsertPayment = z.infer<typeof insertPaymentSchema>;

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
