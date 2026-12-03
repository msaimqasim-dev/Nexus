import { pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

/**
 * Consultation / inquiry submissions captured from the website form.
 */
export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  phone: varchar("phone", { length: 40 }),
  interest: varchar("interest", { length: 80 }).notNull(),
  message: text("message"),
  source: varchar("source", { length: 60 }).default("website"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export type Inquiry = typeof inquiries.$inferSelect;
export type NewInquiry = typeof inquiries.$inferInsert;
