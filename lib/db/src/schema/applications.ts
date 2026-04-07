import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const applicationsTable = pgTable("applications", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  mobile: text("mobile").notNull(),
  countryCode: text("country_code").notNull().default("+91"),
  email: text("email").notNull(),
  visaType: text("visa_type").notNull(),
  destination: text("destination").notNull(),
  passportPhotoUrl: text("passport_photo_url"),
  passportFrontUrl: text("passport_front_url"),
  passportBackUrl: text("passport_back_url"),
  status: text("status").notNull().default("pending"),
  applicationNumber: text("application_number").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertApplicationSchema = createInsertSchema(applicationsTable).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertApplication = z.infer<typeof insertApplicationSchema>;
export type Application = typeof applicationsTable.$inferSelect;
