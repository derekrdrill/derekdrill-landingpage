import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/constants/site";
import { publicAssetExists } from "@/lib/assets";

export const alt = `${siteConfig.name}, ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadHeadshotDataUrl(): Promise<string | null> {
  if (!publicAssetExists(siteConfig.headshot.src)) return null;

  const filePath = join(process.cwd(), "public", siteConfig.headshot.src.replace(/^\//, ""));
  const buffer = await readFile(filePath);
  return `data:image/png;base64,${buffer.toString("base64")}`;
}

export default async function OpenGraphImage() {
  const headshot = await loadHeadshotDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 80,
          background: "#f5f0e6",
          color: "#1b1814",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 640 }}>
          <div style={{ fontSize: 76, fontWeight: 600, letterSpacing: -2 }}>
            {siteConfig.name}
          </div>
          <div style={{ fontSize: 36, color: "#5d554b" }}>{siteConfig.role}</div>
          <div style={{ display: "flex", fontSize: 26, color: "#b5441a", marginTop: 24 }}>
            derekdrill.com · {siteConfig.location}
          </div>
        </div>
        {headshot ? (
          <img
            src={headshot}
            alt=""
            width={320}
            height={320}
            style={{
              borderRadius: 160,
              objectFit: "cover",
              border: "6px solid #1b1814",
            }}
          />
        ) : (
          <div
            style={{
              width: 320,
              height: 320,
              borderRadius: 160,
              background: "#1b1814",
              color: "#f5f0e6",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 96,
              fontWeight: 600,
            }}
          >
            {siteConfig.brand.monogram}
          </div>
        )}
      </div>
    ),
    size,
  );
}