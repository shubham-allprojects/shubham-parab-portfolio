import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = siteConfig.title;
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
          justifyContent: "center",
          background: "#0B0B0D",
          color: "#F5F5F5",
          padding: 72,
        }}
      >
        <div style={{ color: "#F97316", fontSize: 24, letterSpacing: 4 }}>
          FULL STACK ENGINEER
        </div>
        <div style={{ fontSize: 72, fontWeight: 650, marginTop: 18 }}>
          {siteConfig.name}
        </div>
        <div style={{ fontSize: 28, color: "#A1A1AA", marginTop: 18, maxWidth: 860 }}>
          React, Next.js, Java, Spring Boot, and enterprise application delivery.
        </div>
      </div>
    ),
    size,
  );
}
