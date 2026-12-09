import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/data/site";

export const alt = SITE_CONFIG.seo.title.en;
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "72px",
          backgroundColor: "#111318",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "20px",
            letterSpacing: "4px",
            fontWeight: 700,
            color: "#A3E635",
          }}
        >
          <span>TECHNOLOGY LEADER</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 800,
              lineHeight: 1.1,
              color: "#FFFFFF",
            }}
          >
            Rizky Ramadhani Septyantoro Putro
          </div>
          <div
            style={{
              fontSize: "28px",
              fontWeight: 500,
              color: "#AAB0B8",
            }}
          >
            Building Technology. Leading People. Creating Impact.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#AAB0B8",
          }}
        >
          <span>Digital Product Development • System Architecture • Business Operations</span>
          <span style={{ color: "#A3E635", fontWeight: 700 }}>Indonesia</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
