import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { mediaCandidates, mediaFilePath } from "@/lib/media-storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const contentTypes = {
  ".avif": "image/avif", ".gif": "image/gif", ".jpeg": "image/jpeg", ".jpg": "image/jpeg",
  ".appimage": "application/octet-stream", ".deb": "application/vnd.debian.binary-package", ".dmg": "application/octet-stream", ".exe": "application/vnd.microsoft.portable-executable", ".gz": "application/gzip", ".mp4": "video/mp4", ".msi": "application/octet-stream", ".pkg": "application/octet-stream", ".png": "image/png", ".rpm": "application/x-rpm", ".svg": "image/svg+xml", ".tar": "application/x-tar", ".webm": "video/webm", ".webp": "image/webp", ".zip": "application/zip", ".7z": "application/x-7z-compressed",
};

export async function GET(_request, { params }) {
  const { path: parts = [] } = await params;
  const requestedPath = parts.join("/");
  const candidates = [mediaFilePath(parts), ...mediaCandidates(requestedPath)].filter(Boolean);

  for (const candidate of [...new Set(candidates)]) {
    try {
      const body = await readFile(candidate);
      const extension = path.extname(candidate).toLowerCase();
      const isDownload = [".appimage", ".deb", ".dmg", ".exe", ".gz", ".msi", ".pkg", ".rpm", ".tar", ".zip", ".7z"].includes(extension);
      const headers = {
        "Cache-Control": "public, max-age=31536000, immutable",
        "Content-Type": contentTypes[extension] || "application/octet-stream",
      };
      if (isDownload) headers["Content-Disposition"] = `attachment; filename="${path.basename(candidate).replace(/[^ -~]/g, "_")}"`;
      return new NextResponse(body, { headers });
    } catch {
      // Try the next storage location.
    }
  }

  return NextResponse.json({ error: "Media file not found" }, { status: 404 });
}
