import { pgTable, serial, text, numeric } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const settingsTable = pgTable("settings", {
  id: serial("id").primaryKey(),
  shopName: text("shop_name").notNull().default("My Artisan Shop"),
  currency: text("currency").notNull().default("USD"),
  defaultLaborRate: numeric("default_labor_rate", { precision: 10, scale: 2 }).notNull().default("25"),
  aiTone: text("ai_tone").notNull().default("luxury"),
  timezone: text("timezone").notNull().default("America/New_York"),
  platformFeePercent: numeric("platform_fee_percent", { precision: 5, scale: 2 }).notNull().default("6.5"),
});

export const insertSettingsSchema = createInsertSchema(settingsTable).omit({ id: true });
export type InsertSettings = z.infer<typeof insertSettingsSchema>;
export type Settings = typeof settingsTable.$inferSelect;
