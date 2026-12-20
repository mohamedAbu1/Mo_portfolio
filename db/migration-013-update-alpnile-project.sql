-- Rename the third portfolio project, mark it as sold, and set its owner.
-- Safe to re-run: the original project title and live URL identify the target.

START TRANSACTION;

SELECT e.id, e.client_id, d.id
INTO @alpnile_engagement_id, @alpnile_client_id, @alpnile_deliverable_id
FROM engagements e
JOIN deliverables d ON d.engagement_id = e.id
WHERE e.title = 'Nilea — Egypt Travel Discovery & Booking Experience'
  AND d.live_url = 'https://nilea-drab.vercel.app/'
LIMIT 1;

UPDATE clients
SET full_name = 'Mahmoud Shehata'
WHERE id = @alpnile_client_id;

UPDATE engagements
SET title = 'alpnile', status = 'delivered'
WHERE id = @alpnile_engagement_id;

UPDATE deliverables
SET title = 'alpnile',
    public_title = 'alpnile',
    public_client_label = 'Mahmoud Shehata',
    status = 'delivered',
    is_sold = TRUE,
    live_url = 'https://alpnile.com/'
WHERE id = @alpnile_deliverable_id
  AND engagement_id = @alpnile_engagement_id;

COMMIT;
