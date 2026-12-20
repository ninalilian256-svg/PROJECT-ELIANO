-- Removes the automated post-deploy verification rows created on 2026-12-20.
DELETE FROM "contact_inquiries" WHERE "email" = 'deploy-test-1797781557167@example.com';
--> statement-breakpoint
DELETE FROM "job_applications" WHERE "email" = 'deploy-test-1797781557167@example.com';
--> statement-breakpoint
DELETE FROM "newsletter_subscribers" WHERE "email" = 'deploy-test-1797781557167@example.com';
