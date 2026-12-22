-- Add public desktop application downloads to the portfolio workspace.
-- Files may be uploaded through the admin dashboard or linked from a release host.

START TRANSACTION;

INSERT INTO services (code, name)
SELECT 'desktop_app', 'Desktop Application'
WHERE NOT EXISTS (SELECT 1 FROM services WHERE code = 'desktop_app');

CREATE TABLE IF NOT EXISTS desktop_downloads (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  deliverable_id BIGINT UNSIGNED NOT NULL,
  name VARCHAR(160) NOT NULL,
  platform VARCHAR(40) NOT NULL DEFAULT 'Windows',
  version VARCHAR(40) NULL,
  file_name VARCHAR(255) NULL,
  file_url VARCHAR(1000) NOT NULL,
  file_size BIGINT UNSIGNED NULL,
  checksum VARCHAR(128) NULL,
  is_public TINYINT(1) NOT NULL DEFAULT 1,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_desktop_downloads_deliverable (deliverable_id),
  CONSTRAINT fk_desktop_downloads_deliverable
    FOREIGN KEY (deliverable_id) REFERENCES deliverables(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

COMMIT;
