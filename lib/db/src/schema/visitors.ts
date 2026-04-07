import { pgTable, serial, timestamp, text } from "drizzle-orm/pg-core";

export const visitorsTable = pgTable("visitors", {
  id: serial("id").primaryKey(),
  date: text("date").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Visitor = typeof visitorsTable.$inferSelect;
