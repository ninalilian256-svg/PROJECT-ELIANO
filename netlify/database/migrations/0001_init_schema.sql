CREATE TABLE "contact_inquiries" (
	"id" serial PRIMARY KEY NOT NULL,
	"full_name" varchar(120) NOT NULL,
	"email" varchar(200) NOT NULL,
	"company" varchar(160),
	"project_type" varchar(80) NOT NULL,
	"budget" varchar(60) NOT NULL,
	"timeline" varchar(60) NOT NULL,
	"description" text NOT NULL,
	"attachment_name" varchar(200),
	"attachment_type" varchar(120),
	"attachment_size" integer,
	"attachment_data" "bytea",
	"consent" boolean NOT NULL,
	"consent_at" timestamp with time zone NOT NULL,
	"ip_hash" varchar(64),
	"status" varchar(30) DEFAULT 'new' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "job_applications" (
	"id" serial PRIMARY KEY NOT NULL,
	"full_name" varchar(120) NOT NULL,
	"email" varchar(200) NOT NULL,
	"role" varchar(120) NOT NULL,
	"portfolio_url" varchar(300),
	"message" text NOT NULL,
	"cv_name" varchar(200),
	"cv_type" varchar(120),
	"cv_data" "bytea",
	"consent_at" timestamp with time zone NOT NULL,
	"ip_hash" varchar(64),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "newsletter_subscribers" (
	"id" serial PRIMARY KEY NOT NULL,
	"email" varchar(200) NOT NULL,
	"consent_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "contact_created_idx" ON "contact_inquiries" USING btree ("created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "newsletter_email_idx" ON "newsletter_subscribers" USING btree ("email");