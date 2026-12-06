import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/constants/site";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 32,
          background: "#1b1814",
          color: "#f5f0e6",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 28,
          fontWeight: 600,
        }}
      >
        {siteConfig.brand.monogram}
      </div>
    ),
    size,
  );
}
