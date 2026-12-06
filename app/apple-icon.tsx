import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/constants/site";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#1b1814",
          color: "#f5f0e6",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 76,
          fontWeight: 600,
        }}
      >
        {siteConfig.brand.monogram}
      </div>
    ),
    size,
  );
}
