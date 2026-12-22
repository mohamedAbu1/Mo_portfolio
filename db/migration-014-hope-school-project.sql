-- Publish the Hope School bilingual management platform.
-- Demo credentials from the source project are intentionally not stored here.
-- Safe to re-run: stable project title and live URL identify the target.

START TRANSACTION;

INSERT INTO clients (full_name, email, notes)
SELECT 'Al Amal School', NULL, 'Public portfolio project: bilingual school management platform'
WHERE NOT EXISTS (
  SELECT 1 FROM clients WHERE full_name = 'Al Amal School' AND email IS NULL
);

SELECT id INTO @hope_school_client_id
FROM clients
WHERE full_name = 'Al Amal School' AND email IS NULL
ORDER BY id DESC
LIMIT 1;

INSERT INTO engagements (client_id, title, description, status)
SELECT
  @hope_school_client_id,
  'Hope School — Bilingual School Management System',
  'A bilingual school management platform for students, teachers, classes, attendance, grades, schedules, payments, reports, and settings, with a local-first experience and an optional Supabase layer.',
  'delivered'
WHERE NOT EXISTS (
  SELECT 1 FROM engagements
  WHERE title = 'Hope School — Bilingual School Management System'
);

SELECT id INTO @hope_school_engagement_id
FROM engagements
WHERE title = 'Hope School — Bilingual School Management System'
ORDER BY id DESC
LIMIT 1;

UPDATE engagements
SET client_id = @hope_school_client_id,
    description = 'A bilingual school management platform for students, teachers, classes, attendance, grades, schedules, payments, reports, and settings, with a local-first experience and an optional Supabase layer.',
    status = 'delivered'
WHERE id = @hope_school_engagement_id;

SELECT id INTO @website_service_id
FROM services
WHERE code = 'website'
LIMIT 1;

INSERT INTO deliverables (
  engagement_id, service_id, title, description, status, visibility,
  public_title, public_description, public_client_label, cover_image_url,
  live_url, source_url, price, currency, is_sold
)
SELECT
  @hope_school_engagement_id,
  @website_service_id,
  'Hope School — School Management Platform',
  'A responsive bilingual school management platform with dashboard analytics, student and teacher management, attendance, grades, schedules, payments, reports, and local-first support.',
  'delivered',
  'public',
  'Hope School — Bilingual School Management System',
  'A bilingual school operations platform covering students, teachers, classes, attendance, grades, schedules, payments, reports, and settings, with a polished RTL/LTR dashboard and local-first support.',
  'Al Amal School',
  'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/hope-school/01-dashboard.png',
  'https://amal-school-management.vercel.app/',
  'https://github.com/mohamedAbu1/amal-school-management',
  NULL,
  'USD',
  FALSE
WHERE NOT EXISTS (
  SELECT 1 FROM deliverables
  WHERE engagement_id = @hope_school_engagement_id AND service_id = @website_service_id
);

SELECT id INTO @hope_school_deliverable_id
FROM deliverables
WHERE engagement_id = @hope_school_engagement_id AND service_id = @website_service_id
ORDER BY id DESC
LIMIT 1;

UPDATE deliverables
SET service_id = @website_service_id,
    title = 'Hope School — School Management Platform',
    description = 'A responsive bilingual school management platform with dashboard analytics, student and teacher management, attendance, grades, schedules, payments, reports, and local-first support.',
    status = 'delivered',
    visibility = 'public',
    public_title = 'Hope School — Bilingual School Management System',
    public_description = 'A bilingual school operations platform covering students, teachers, classes, attendance, grades, schedules, payments, reports, and settings, with a polished RTL/LTR dashboard and local-first support.',
    public_client_label = 'Al Amal School',
    cover_image_url = 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/hope-school/01-dashboard.png',
    live_url = 'https://amal-school-management.vercel.app/',
    source_url = 'https://github.com/mohamedAbu1/amal-school-management',
    price = NULL,
    currency = 'USD',
    is_sold = FALSE
WHERE id = @hope_school_deliverable_id;

INSERT IGNORE INTO technologies (name, slug) VALUES
  ('Next.js', 'next-js'),
  ('React', 'react'),
  ('JavaScript', 'javascript'),
  ('Tailwind CSS', 'tailwind-css'),
  ('Supabase', 'supabase'),
  ('Electron', 'electron'),
  ('PWA', 'pwa');

INSERT IGNORE INTO deliverable_technologies (deliverable_id, technology_id)
SELECT @hope_school_deliverable_id, id
FROM technologies
WHERE slug IN ('next-js', 'react', 'javascript', 'tailwind-css', 'supabase', 'electron', 'pwa');

INSERT INTO deliverable_files (deliverable_id, file_type, file_url, is_public, alt_text, sort_order)
SELECT @hope_school_deliverable_id, 'image', 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/hope-school/01-dashboard.png', TRUE,
  'Hope School weekly timetable dashboard in Arabic RTL layout', 0
WHERE NOT EXISTS (SELECT 1 FROM deliverable_files WHERE deliverable_id = @hope_school_deliverable_id AND file_url = 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/hope-school/01-dashboard.png');

INSERT INTO deliverable_files (deliverable_id, file_type, file_url, is_public, alt_text, sort_order)
SELECT @hope_school_deliverable_id, 'image', 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/hope-school/02-payments.png', TRUE,
  'Hope School payments and reports dashboard', 1
WHERE NOT EXISTS (SELECT 1 FROM deliverable_files WHERE deliverable_id = @hope_school_deliverable_id AND file_url = 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/hope-school/02-payments.png');

INSERT INTO deliverable_files (deliverable_id, file_type, file_url, is_public, alt_text, sort_order)
SELECT @hope_school_deliverable_id, 'image', 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/hope-school/03-grades.png', TRUE,
  'Hope School grades and exams management screen', 2
WHERE NOT EXISTS (SELECT 1 FROM deliverable_files WHERE deliverable_id = @hope_school_deliverable_id AND file_url = 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/hope-school/03-grades.png');

INSERT INTO deliverable_files (deliverable_id, file_type, file_url, is_public, alt_text, sort_order)
SELECT @hope_school_deliverable_id, 'image', 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/hope-school/04-attendance.png', TRUE,
  'Hope School attendance and absence tracking screen', 3
WHERE NOT EXISTS (SELECT 1 FROM deliverable_files WHERE deliverable_id = @hope_school_deliverable_id AND file_url = 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/hope-school/04-attendance.png');

INSERT INTO deliverable_files (deliverable_id, file_type, file_url, is_public, alt_text, sort_order)
SELECT @hope_school_deliverable_id, 'image', 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/hope-school/05-login.png', TRUE,
  'Hope School bilingual login screen', 4
WHERE NOT EXISTS (SELECT 1 FROM deliverable_files WHERE deliverable_id = @hope_school_deliverable_id AND file_url = 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/hope-school/05-login.png');

INSERT INTO deliverable_files (deliverable_id, file_type, file_url, is_public, alt_text, sort_order)
SELECT @hope_school_deliverable_id, 'image', 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/hope-school/06-dashboard-overview.png', TRUE,
  'Hope School overview dashboard with attendance and student analytics', 5
WHERE NOT EXISTS (SELECT 1 FROM deliverable_files WHERE deliverable_id = @hope_school_deliverable_id AND file_url = 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/hope-school/06-dashboard-overview.png');

INSERT INTO deliverable_files (deliverable_id, file_type, file_url, is_public, alt_text, sort_order)
SELECT @hope_school_deliverable_id, 'image', 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/hope-school/07-students.png', TRUE,
  'Hope School student management screen with add-student form', 6
WHERE NOT EXISTS (SELECT 1 FROM deliverable_files WHERE deliverable_id = @hope_school_deliverable_id AND file_url = 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/hope-school/07-students.png');

INSERT INTO deliverable_files (deliverable_id, file_type, file_url, is_public, alt_text, sort_order)
SELECT @hope_school_deliverable_id, 'image', 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/hope-school/08-teachers.png', TRUE,
  'Hope School teachers and classes management screen', 7
WHERE NOT EXISTS (SELECT 1 FROM deliverable_files WHERE deliverable_id = @hope_school_deliverable_id AND file_url = 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/hope-school/08-teachers.png');

COMMIT;
