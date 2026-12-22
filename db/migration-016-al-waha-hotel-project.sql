-- Publish Al-Waha Hotel Operations as a public portfolio project.
-- Intentionally excludes demo credentials and private repository details.

START TRANSACTION;

INSERT INTO clients (full_name, email, notes)
SELECT 'Al-Waha Hotel', NULL, 'Public portfolio project: bilingual hotel operations platform'
WHERE NOT EXISTS (
  SELECT 1 FROM clients WHERE full_name = 'Al-Waha Hotel' AND (email IS NULL OR email = '')
);

SELECT id INTO @al_waha_hotel_client_id
FROM clients
WHERE full_name = 'Al-Waha Hotel' AND (email IS NULL OR email = '')
ORDER BY id DESC LIMIT 1;

INSERT INTO engagements (client_id, title, description, status)
SELECT @al_waha_hotel_client_id,
       'Al-Waha Hotel Operations — Bilingual Hotel Management Platform',
       'A bilingual RTL/LTR hotel operations platform for rooms, housekeeping, maintenance, complaints, staff, inventory, reports, and settings, with local-first and PWA support.',
       'delivered'
WHERE NOT EXISTS (
  SELECT 1 FROM engagements
  WHERE client_id = @al_waha_hotel_client_id
    AND title = 'Al-Waha Hotel Operations — Bilingual Hotel Management Platform'
);

SELECT id INTO @al_waha_hotel_engagement_id
FROM engagements
WHERE client_id = @al_waha_hotel_client_id
  AND title = 'Al-Waha Hotel Operations — Bilingual Hotel Management Platform'
ORDER BY id DESC LIMIT 1;

UPDATE engagements
SET description = 'A bilingual RTL/LTR hotel operations platform for rooms, housekeeping, maintenance, complaints, staff, inventory, reports, and settings, with local-first and PWA support.',
    status = 'delivered'
WHERE id = @al_waha_hotel_engagement_id;

SELECT id INTO @website_service_id
FROM services
WHERE code = 'website'
LIMIT 1;

INSERT INTO deliverables (
  engagement_id, service_id, title, description, status, visibility,
  public_title, public_description, public_client_label, cover_image_url,
  live_url, source_url, price, currency, is_sold
)
SELECT @al_waha_hotel_engagement_id, @website_service_id,
       'Al-Waha Hotel Operations — Hotel Management Platform',
       'A responsive bilingual hotel operations platform with operational dashboard, room management, housekeeping, maintenance, complaints, staff, inventory, reports, and settings.',
       'delivered', 'public',
       'Al-Waha Hotel Operations — Bilingual Hotel Management Platform',
       'A polished RTL/LTR hotel operations experience covering rooms, housekeeping, maintenance, complaints, staff, inventory, reports, and settings, with local-first and PWA support.',
       'Al-Waha Hotel',
       'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/al-waha-hotel/01-dashboard.png',
       'https://al-waha-hotel-operations.vercel.app/', NULL, NULL, 'USD', FALSE
WHERE NOT EXISTS (
  SELECT 1 FROM deliverables
  WHERE engagement_id = @al_waha_hotel_engagement_id AND service_id = @website_service_id
);

SELECT id INTO @al_waha_hotel_deliverable_id
FROM deliverables
WHERE engagement_id = @al_waha_hotel_engagement_id AND service_id = @website_service_id
ORDER BY id DESC LIMIT 1;

UPDATE deliverables
SET title = 'Al-Waha Hotel Operations — Hotel Management Platform',
    description = 'A responsive bilingual hotel operations platform with operational dashboard, room management, housekeeping, maintenance, complaints, staff, inventory, reports, and settings.',
    status = 'delivered', visibility = 'public',
    public_title = 'Al-Waha Hotel Operations — Bilingual Hotel Management Platform',
    public_description = 'A polished RTL/LTR hotel operations experience covering rooms, housekeeping, maintenance, complaints, staff, inventory, reports, and settings, with local-first and PWA support.',
    public_client_label = 'Al-Waha Hotel',
    cover_image_url = 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/al-waha-hotel/01-dashboard.png',
    live_url = 'https://al-waha-hotel-operations.vercel.app/',
    source_url = NULL, price = NULL, currency = 'USD', is_sold = FALSE
WHERE id = @al_waha_hotel_deliverable_id;

INSERT INTO technologies (name, slug)
VALUES ('Next.js', 'next-js'), ('React', 'react'), ('JavaScript', 'javascript'),
       ('Tailwind CSS', 'tailwind-css'), ('Supabase', 'supabase'),
       ('Electron', 'electron'), ('PWA', 'pwa')
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT IGNORE INTO deliverable_technologies (deliverable_id, technology_id)
SELECT @al_waha_hotel_deliverable_id, t.id
FROM technologies t
WHERE t.slug IN ('next-js', 'react', 'javascript', 'tailwind-css', 'supabase', 'electron', 'pwa');

INSERT INTO deliverable_files (deliverable_id, file_type, file_url, is_public, alt_text, sort_order)
SELECT @al_waha_hotel_deliverable_id, 'image', x.file_url, TRUE, x.alt_text, x.sort_order
FROM (
  SELECT 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/al-waha-hotel/01-dashboard.png' AS file_url, 0 AS sort_order, 'Al-Waha Hotel operations dashboard with occupancy, rooms, alerts, and daily activity' AS alt_text
  UNION ALL SELECT 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/al-waha-hotel/02-maintenance.png', 1, 'Al-Waha Hotel maintenance work orders and room maintenance history'
  UNION ALL SELECT 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/al-waha-hotel/03-inventory.png', 2, 'Al-Waha Hotel inventory and supplies management screen'
  UNION ALL SELECT 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/al-waha-hotel/04-reports.png', 3, 'Al-Waha Hotel operational reports and performance dashboard'
  UNION ALL SELECT 'https://raw.githubusercontent.com/mohamedAbu1/Mo_portfolio/main/public/uploads/projects/al-waha-hotel/05-settings.png', 4, 'Al-Waha Hotel roles, permissions, departments, floors, and settings screen'
) x
WHERE NOT EXISTS (
  SELECT 1 FROM deliverable_files df
  WHERE df.deliverable_id = @al_waha_hotel_deliverable_id AND df.file_url = x.file_url
);

COMMIT;
