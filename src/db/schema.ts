import {
  pgTable,
  text,
  timestamp,
  primaryKey,
  integer,
  uuid,
  numeric,
  date,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import type { AdapterAccountType } from "next-auth/adapters";
import { relations } from "drizzle-orm";

// --- Auth.js required tables (Drizzle adapter schema) ---

export const users = pgTable("user", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name"),
  email: text("email").notNull().unique(),
  emailVerified: timestamp("emailVerified", { mode: "date" }),
  image: text("image"),
});

export const accounts = pgTable(
  "account",
  {
    userId: uuid("userId")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").$type<AdapterAccountType>().notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("providerAccountId").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
  },
  (account) => [
    primaryKey({ columns: [account.provider, account.providerAccountId] }),
  ],
);

export const sessions = pgTable("session", {
  sessionToken: text("sessionToken").primaryKey(),
  userId: uuid("userId")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { mode: "date" }).notNull(),
});

export const verificationTokens = pgTable(
  "verificationToken",
  {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires", { mode: "date" }).notNull(),
  },
  (verificationToken) => [
    primaryKey({
      columns: [verificationToken.identifier, verificationToken.token],
    }),
  ],
);

// --- App tables ---

// A catalog of known blood test types with default reference ranges.
// Ranges here are typical adult ranges for reference only, not medical advice,
// and can vary by lab/sex/age - users can eventually override per result.
export const testTypes = pgTable("test_type", {
  id: uuid("id").defaultRandom().primaryKey(),
  key: text("key").notNull().unique(), // e.g. "ldl_cholesterol"
  name: text("name").notNull(), // e.g. "LDL Cholesterol"
  unit: text("unit").notNull(), // e.g. "mg/dL"
  category: text("category").notNull(), // e.g. "Lipid Panel"
  refLow: numeric("ref_low", { precision: 10, scale: 2 }),
  refHigh: numeric("ref_high", { precision: 10, scale: 2 }),
});

export const testResults = pgTable(
  "test_result",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    testTypeId: uuid("test_type_id")
      .notNull()
      .references(() => testTypes.id, { onDelete: "cascade" }),
    value: numeric("value", { precision: 10, scale: 2 }).notNull(),
    takenOn: date("taken_on", { mode: "date" }).notNull(),
    notes: text("notes"),
    createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("test_result_user_type_date_idx").on(
      table.userId,
      table.testTypeId,
      table.takenOn,
    ),
  ],
);

export const testResultsRelations = relations(testResults, ({ one }) => ({
  testType: one(testTypes, {
    fields: [testResults.testTypeId],
    references: [testTypes.id],
  }),
  user: one(users, {
    fields: [testResults.userId],
    references: [users.id],
  }),
}));

export const usersRelations = relations(users, ({ many }) => ({
  testResults: many(testResults),
}));
