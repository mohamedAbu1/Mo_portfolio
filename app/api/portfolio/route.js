import { NextResponse } from "next/server";
import { query } from "@/lib/mysql";
import { mediaExists, mediaUrl } from "@/lib/media-storage";

export const dynamic = "force-dynamic";

function slugify(value) {
  return String(value || "project").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const portfolioCache = globalThis.__codeifyPortfolioCache || { data: null, expiresAt: 0, inFlight: null };
globalThis.__codeifyPortfolioCache = portfolioCache;
const PORTFOLIO_CACHE_TTL = 60 * 1000;

async function loadPortfolio() {
  try {
    const rows = await query(`
      SELECT e.id AS engagement_id, e.title AS engagement_title, e.description AS engagement_description, e.created_at,
        d.id AS deliverable_id, d.title, d.public_title, d.public_description, d.cover_image_url,
        d.live_url, d.source_url, d.android_url, d.ios_url, d.status, d.price, d.currency, d.is_sold, s.code AS service_code, s.name AS service_name
      FROM engagements e
      INNER JOIN deliverables d ON d.engagement_id = e.id
      INNER JOIN services s ON s.id = d.service_id
      WHERE d.visibility = 'public' AND d.status <> 'archived'
      ORDER BY e.created_at DESC, d.created_at ASC
    `);

    const projects = new Map();
    const projectByDeliverable = new Map();
    const connectedByDeliverable = new Map();
    for (const row of rows) {
      if (!projects.has(row.engagement_id)) projects.set(row.engagement_id, {
        id: `db-${row.engagement_id}`, engagementId: row.engagement_id, projectTitle: row.public_title || row.engagement_title, projectSummary: row.public_description || row.engagement_description,
        date: row.created_at ? new Date(row.created_at).getFullYear().toString() : "", category: [], solutionType: "",
        platforms: [], technologies: [], features: [], connectedDeliverables: [], downloads: [], imgPaths: [], liveUrl: "", githubUrl: "", appUrl: "",
        price: row.price, currency: row.currency || "USD", isSold: Boolean(row.is_sold), availabilityKey: row.is_sold ? "sold" : "available",
        projectKey: slugify(row.engagement_title),
      });
      const project = projects.get(row.engagement_id);
      if (row.cover_image_url && !project.imgPaths.includes(row.cover_image_url)) project.imgPaths.push(row.cover_image_url);
      const title = row.public_title || row.title;
      if (!project.liveUrl && row.live_url) project.liveUrl = row.live_url;
      if (!project.githubUrl && row.source_url) project.githubUrl = row.source_url;
      if (!project.appUrl && row.android_url) project.appUrl = row.android_url;
      if (!project.category.includes(row.service_name)) project.category.push(row.service_name);
      project.platforms.push({ name: row.service_name, code: row.service_code, detail: row.public_description || row.title });
      const connectedDeliverable = { id: row.deliverable_id, title, service: row.service_name, serviceCode: row.service_code, statusKey: row.status, url: row.live_url || row.source_url || row.android_url || row.ios_url || "", technologies: [], imgPaths: row.cover_image_url ? [row.cover_image_url] : [], downloads: [] };
      project.connectedDeliverables.push(connectedDeliverable);
      projectByDeliverable.set(String(row.deliverable_id), project);
      connectedByDeliverable.set(String(row.deliverable_id), connectedDeliverable);
    }

    const deliverableIds = [...projectByDeliverable.keys()];
    const technologyNamesByProject = new Map([...projects.values()].map((project) => [project.engagementId, new Set()]));
    if (deliverableIds.length) {
      const placeholders = deliverableIds.map(() => "?").join(",");
      const [technologyRows, files, downloadRows] = await Promise.all([
        query(`SELECT dt.deliverable_id, t.name FROM technologies t JOIN deliverable_technologies dt ON dt.technology_id=t.id WHERE dt.deliverable_id IN (${placeholders}) ORDER BY t.name ASC`, deliverableIds),
        query(`SELECT deliverable_id, file_url FROM deliverable_files WHERE deliverable_id IN (${placeholders}) AND file_type='image' AND is_public=TRUE ORDER BY sort_order ASC,id ASC`, deliverableIds),
        query(`SELECT id, deliverable_id, name, platform, version, file_name, file_url, file_size, checksum FROM desktop_downloads WHERE deliverable_id IN (${placeholders}) AND is_public=TRUE ORDER BY sort_order ASC,id ASC`, deliverableIds),
      ]);
      technologyRows.forEach((item) => {
        const project = projectByDeliverable.get(String(item.deliverable_id));
        if (project) technologyNamesByProject.get(project.engagementId)?.add(item.name);
      });
      files.forEach((file) => {
        const project = projectByDeliverable.get(String(file.deliverable_id));
        const connected = connectedByDeliverable.get(String(file.deliverable_id));
        if (connected && !connected.imgPaths.includes(file.file_url)) connected.imgPaths.push(file.file_url);
        if (project && !project.imgPaths.includes(file.file_url)) project.imgPaths.push(file.file_url);
      });
      downloadRows.forEach((download) => {
        const project = projectByDeliverable.get(String(download.deliverable_id));
        const connected = connectedByDeliverable.get(String(download.deliverable_id));
        const item = {
          id: download.id,
          name: download.name,
          platform: download.platform,
          version: download.version,
          fileName: download.file_name,
          fileSize: download.file_size,
          checksum: download.checksum,
          url: download.file_url,
        };
        if (connected) connected.downloads.push(item);
        if (project) project.downloads.push(item);
      });
    }

    for (const project of projects.values()) {
      project.technologies = [...(technologyNamesByProject.get(project.engagementId) || [])].map((name) => ({ name }));
      project.solutionType = project.category.join(" + ");
      project.connectedDeliverables.forEach((item) => { item.technologies = project.technologies.map((technology) => technology.name); });
    }

    const data = await Promise.all([...projects.values()].map(async (project) => {
      const availableImages = (await Promise.all(project.imgPaths.map(async (value) => ({ value, exists: await mediaExists(value) })))).filter((item) => item.exists).map((item) => mediaUrl(item.value));
      const connectedDeliverables = await Promise.all(project.connectedDeliverables.map(async (item) => ({ ...item, imgPaths: (await Promise.all(item.imgPaths.map(async (value) => ({ value, exists: await mediaExists(value) })))).filter((image) => image.exists).map((image) => mediaUrl(image.value)) })));
      const normalizeDownloads = async (items) => (await Promise.all((items || []).map(async (item) => ({ ...item, exists: await mediaExists(item.url) })))).filter((item) => item.exists).map((item) => ({ id: item.id, name: item.name, platform: item.platform, version: item.version, fileName: item.fileName, fileSize: item.fileSize, checksum: item.checksum, url: mediaUrl(item.url) }));
      const downloads = await normalizeDownloads(project.downloads);
      const connectedWithDownloads = await Promise.all(connectedDeliverables.map(async (item) => ({ ...item, downloads: await normalizeDownloads(item.downloads) })));
      return { ...project, imgPaths: availableImages, downloads, connectedDeliverables: connectedWithDownloads };
    }));
    return data;
  } catch (error) {
    console.error("Portfolio query failed:", error);
    throw error;
  }
}

function portfolioResponse(data) {
  const response = NextResponse.json({ data }, { status: 200 });
  response.headers.set("Cache-Control", "public, max-age=30, s-maxage=60, stale-while-revalidate=300");
  return response;
}

export async function GET() {
  const now = Date.now();
  if (portfolioCache.data && portfolioCache.expiresAt > now) return portfolioResponse(portfolioCache.data);

  const refresh = portfolioCache.inFlight || (portfolioCache.inFlight = loadPortfolio()
    .then((data) => {
      portfolioCache.data = data;
      portfolioCache.expiresAt = Date.now() + PORTFOLIO_CACHE_TTL;
      return data;
    }));

  try {
    return portfolioResponse(await refresh);
  } catch {
    if (portfolioCache.data) return portfolioResponse(portfolioCache.data);
    return NextResponse.json({ error: "Unable to load portfolio" }, { status: 500 });
  } finally {
    if (portfolioCache.inFlight === refresh) portfolioCache.inFlight = null;
  }
}




