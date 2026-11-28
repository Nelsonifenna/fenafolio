import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social share image for every page. */
export default function OpengraphImage() {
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
          background: "#f7f5f0",
          color: "#1c1c1a",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#5f5d58",
            fontFamily: "monospace",
          }}
        >
          Portfolio
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, lineHeight: 1, letterSpacing: -2 }}>{site.name}</div>
          <div
            style={{
              marginTop: 32,
              fontSize: 34,
              color: "#3d5a47",
              fontFamily: "sans-serif",
            }}
          >
            {site.role}
          </div>
        </div>
        <div style={{ display: "flex", height: 2, background: "#1c1c1a" }} />
      </div>
    ),
    size,
  );
}
