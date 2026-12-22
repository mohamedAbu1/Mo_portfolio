-- Publish the Shifa Clinic Manager bilingual clinic operations platform.
-- Demo credentials and the private source repository are intentionally not exposed.
-- Safe to re-run: the stable project title and live URL identify the target.

START TRANSACTION;

INSERT INTO clients (full_name, email, notes)
SELECT 'Shifa Clinics', NULL, 'Public portfolio project: bilingual clinic management platform'
WHERE NOT EXISTS (
  SELECT 1 FROM clients WHERE full_name = 'Shifa Clinics' AND email IS NULL
);

SELECT id INTO @shifa_clinic_client_id
FROM clients
WHERE full_name = 'Shifa Clinics' AND email IS NULL
ORDER BY id DESC
LIMIT 1;

INSERT INTO engagements (client_id, title, description, status)
SELECT
  @shifa_clinic_client_id,
  'Shifa Clinic Manager — Bilingual Clinic Operations Platform',
  'A bilingual RTL/LTR clinic operations platform for appointments, patients, medical files, billing, inventory, reports, and clinic settings, with local-first and PWA support.',
  'delivered'
WHERE NOT EXISTS (
  SELECT 1 FROM engagements
  WHERE title = 'Shifa Clinic Manager — Bilingual Clinic Operations Platform'
);

SELECT id INTO @shifa_clinic_engagement_id
FROM engagements
WHERE title = 'Shifa Clinic Manager — Bilingual Clinic Operations Platform'
ORDER BY id DESC
LIMIT 1;

UPDATE engagements
SET client_id = @shifa_clinic_client_id,
    description = 'A bilingual RTL/LTR clinic operations platform for appointments, patients, medical files, billing, inventory, reports, and clinic settings, with local-first and PWA support.',
    status = 'delivered'
WHERE id = @shifa_clinic_engagement_id;

SELECT id INTO @website_service_id
FROM services
WHERE code = 'website'
LIMIT 1;

INSERT INTO deliverables (
  engagement_id, service_id, title, description, status, visibility,
  public_title, public_description, public_client_label, cover_image_url,
  live_url, price, currency, is_sold
)
SELECT
  @shifa_clinic_engagement_id,
  @website_service_id,
  'Shifa Clinic Manager — Clinic Management Platform',
  'A responsive bilingual clinic management platform with dashboard analytics, appointments, patient records, medical files, billing, inventory, reports, and clinic settings.',
  'delivered',
  'public',
  'Shifa Clinic Manager — Bilingual Clinic Operations Platform',
  'A polished RTL/LTR clinic operations experience covering appointments, patients, medical files, billing, inventory, reports, and settings, with local-first and PWA support.',
  'Shifa Clinics',
  'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/shifa-clinic/01-dashboard.png',
  'https://shifa-clinic-manager-git-main-mohamed-abous-projects.vercel.app/',
  NULL,
  'USD',
  FALSE
WHERE NOT EXISTS (
  SELECT 1 FROM deliverables
  WHERE engagement_id = @shifa_clinic_engagement_id AND service_id = @website_service_id
);

SELECT id INTO @shifa_clinic_deliverable_id
FROM deliverables
WHERE engagement_id = @shifa_clinic_engagement_id AND service_id = @website_service_id
ORDER BY id DESC
LIMIT 1;

UPDATE deliverables
SET service_id = @website_service_id,
    title = 'Shifa Clinic Manager — Clinic Management Platform',
    description = 'A responsive bilingual clinic management platform with dashboard analytics, appointments, patient records, medical files, billing, inventory, reports, and clinic settings.',
    status = 'delivered',
    visibility = 'public',
    public_title = 'Shifa Clinic Manager — Bilingual Clinic Operations Platform',
    public_description = 'A polished RTL/LTR clinic operations experience covering appointments, patients, medical files, billing, inventory, reports, and settings, with local-first and PWA support.',
    public_client_label = 'Shifa Clinics',
    cover_image_url = 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/shifa-clinic/01-dashboard.png',
    live_url = 'https://shifa-clinic-manager-git-main-mohamed-abous-projects.vercel.app/',
    source_url = NULL,
    price = NULL,
    currency = 'USD',
    is_sold = FALSE
WHERE id = @shifa_clinic_deliverable_id;

INSERT IGNORE INTO technologies (name, slug) VALUES
  ('Next.js', 'next-js'),
  ('React', 'react'),
  ('JavaScript', 'javascript'),
  ('Tailwind CSS', 'tailwind-css'),
  ('Supabase', 'supabase'),
  ('Electron', 'electron'),
  ('PWA', 'pwa');

INSERT IGNORE INTO deliverable_technologies (deliverable_id, technology_id)
SELECT @shifa_clinic_deliverable_id, id
FROM technologies
WHERE slug IN ('next-js', 'react', 'javascript', 'tailwind-css', 'supabase', 'electron', 'pwa');

INSERT INTO deliverable_files (deliverable_id, file_type, file_url, is_public, alt_text, sort_order)
SELECT @shifa_clinic_deliverable_id, 'image', 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/shifa-clinic/01-dashboard.png', TRUE,
  'Shifa clinic dashboard with appointments, revenue analytics, and waiting room overview', 0
WHERE NOT EXISTS (SELECT 1 FROM deliverable_files WHERE deliverable_id = @shifa_clinic_deliverable_id AND file_url = 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/shifa-clinic/01-dashboard.png');

INSERT INTO deliverable_files (deliverable_id, file_type, file_url, is_public, alt_text, sort_order)
SELECT @shifa_clinic_deliverable_id, 'image', 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/shifa-clinic/02-appointments.png', TRUE,
  'Shifa clinic appointment calendar with status filters and daily schedule', 1
WHERE NOT EXISTS (SELECT 1 FROM deliverable_files WHERE deliverable_id = @shifa_clinic_deliverable_id AND file_url = 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/shifa-clinic/02-appointments.png');

INSERT INTO deliverable_files (deliverable_id, file_type, file_url, is_public, alt_text, sort_order)
SELECT @shifa_clinic_deliverable_id, 'image', 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/shifa-clinic/03-reports.png', TRUE,
  'Shifa clinic reporting dashboard with revenue, visits, and doctor performance analytics', 2
WHERE NOT EXISTS (SELECT 1 FROM deliverable_files WHERE deliverable_id = @shifa_clinic_deliverable_id AND file_url = 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/shifa-clinic/03-reports.png');

INSERT INTO deliverable_files (deliverable_id, file_type, file_url, is_public, alt_text, sort_order)
SELECT @shifa_clinic_deliverable_id, 'image', 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/shifa-clinic/04-invoices-inventory.png', TRUE,
  'Shifa clinic invoices, payments, and medical inventory management screen', 3
WHERE NOT EXISTS (SELECT 1 FROM deliverable_files WHERE deliverable_id = @shifa_clinic_deliverable_id AND file_url = 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/shifa-clinic/04-invoices-inventory.png');

INSERT INTO deliverable_files (deliverable_id, file_type, file_url, is_public, alt_text, sort_order)
SELECT @shifa_clinic_deliverable_id, 'image', 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/shifa-clinic/05-patients.png', TRUE,
  'Shifa clinic patient management screen with search and patient registration form', 4
WHERE NOT EXISTS (SELECT 1 FROM deliverable_files WHERE deliverable_id = @shifa_clinic_deliverable_id AND file_url = 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/shifa-clinic/05-patients.png');

COMMIT;
