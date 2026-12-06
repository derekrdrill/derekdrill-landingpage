import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/constants/site";

export const alt = `${siteConfig.name}, ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#f5f0e6",
          color: "#1b1814",
        }}
      >
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: 44,
            background: "#1b1814",
            color: "#f5f0e6",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 36,
            fontWeight: 600,
          }}
        >
          {siteConfig.brand.monogram}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 76, fontWeight: 600, letterSpacing: -2 }}>
            {siteConfig.name}
          </div>
          <div style={{ fontSize: 36, color: "#5d554b" }}>{siteConfig.role}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#b5441a" }}>
          derekdrill.com · {siteConfig.location}
        </div>
      </div>
    ),
    size,
  );
}
