import {
  boolean,
  customType,
  index,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
  varchar,
} from "drizzle-orm/pg-core";

const bytea = customType<{ data: Buffer; driverData: Buffer }>({
  dataType() {
    return "bytea";
  },
});

/** Project inquiries submitted through /contact */
export const contactInquiries = pgTable(
  "contact_inquiries",
  {
    id: serial("id").primaryKey(),
    fullName: varchar("full_name", { length: 120 }).notNull(),
    email: varchar("email", { length: 200 }).notNull(),
    company: varchar("company", { length: 160 }),
    projectType: varchar("project_type", { length: 80 }).notNull(),
    budget: varchar("budget", { length: 60 }).notNull(),
    timeline: varchar("timeline", { length: 60 }).notNull(),
    description: text("description").notNull(),
    attachmentName: varchar("attachment_name", { length: 200 }),
    attachmentType: varchar("attachment_type", { length: 120 }),
    attachmentSize: integer("attachment_size"),
    attachmentData: bytea("attachment_data"),
    consent: boolean("consent").notNull(),
    consentAt: timestamp("consent_at", { withTimezone: true }).notNull(),
    /** salted SHA-256 hash of the IP — never the raw address */
    ipHash: varchar("ip_hash", { length: 64 }),
    status: varchar("status", { length: 30 }).notNull().default("new"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("contact_created_idx").on(t.createdAt)],
);

export const newsletterSubscribers = pgTable(
  "newsletter_subscribers",
  {
    id: serial("id").primaryKey(),
    email: varchar("email", { length: 200 }).notNull(),
    consentAt: timestamp("consent_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("newsletter_email_idx").on(t.email)],
);

export const jobApplications = pgTable("job_applications", {
  id: serial("id").primaryKey(),
  fullName: varchar("full_name", { length: 120 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  role: varchar("role", { length: 120 }).notNull(),
  portfolioUrl: varchar("portfolio_url", { length: 300 }),
  message: text("message").notNull(),
  cvName: varchar("cv_name", { length: 200 }),
  cvType: varchar("cv_type", { length: 120 }),
  cvData: bytea("cv_data"),
  consentAt: timestamp("consent_at", { withTimezone: true }).notNull(),
  ipHash: varchar("ip_hash", { length: 64 }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
