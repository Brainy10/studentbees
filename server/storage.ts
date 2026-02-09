import {
  helpRequests,
  studentApplications,
  payments,
  type HelpRequest,
  type InsertHelpRequest,
  type StudentApplication,
  type InsertStudentApplication,
  type Payment,
  type InsertPayment,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, ilike } from "drizzle-orm";

export interface IStorage {
  createHelpRequest(data: InsertHelpRequest): Promise<HelpRequest>;
  getHelpRequests(): Promise<HelpRequest[]>;

  createStudentApplication(data: InsertStudentApplication): Promise<StudentApplication>;
  getStudentApplications(): Promise<StudentApplication[]>;

  createPayment(data: InsertPayment): Promise<Payment>;
  updatePaymentStatus(id: number, status: string, stripePaymentIntentId?: string): Promise<Payment | undefined>;
  getPayments(): Promise<Payment[]>;
}

export class DatabaseStorage implements IStorage {
  async createHelpRequest(data: InsertHelpRequest): Promise<HelpRequest> {
    const [result] = await db.insert(helpRequests).values(data).returning();
    return result;
  }

  async getHelpRequests(): Promise<HelpRequest[]> {
    return db.select().from(helpRequests).orderBy(desc(helpRequests.createdAt));
  }

  async createStudentApplication(data: InsertStudentApplication): Promise<StudentApplication> {
    const [result] = await db.insert(studentApplications).values(data).returning();
    return result;
  }

  async getStudentApplications(): Promise<StudentApplication[]> {
    return db.select().from(studentApplications).orderBy(desc(studentApplications.createdAt));
  }

  async createPayment(data: InsertPayment): Promise<Payment> {
    const [result] = await db.insert(payments).values(data).returning();
    return result;
  }

  async updatePaymentStatus(id: number, status: string, stripePaymentIntentId?: string): Promise<Payment | undefined> {
    const updateData: Partial<Payment> = { status };
    if (stripePaymentIntentId) {
      updateData.stripePaymentIntentId = stripePaymentIntentId;
    }
    const [result] = await db
      .update(payments)
      .set(updateData)
      .where(eq(payments.id, id))
      .returning();
    return result;
  }

  async getPayments(): Promise<Payment[]> {
    return db.select().from(payments).orderBy(desc(payments.createdAt));
  }
}

export const storage = new DatabaseStorage();
