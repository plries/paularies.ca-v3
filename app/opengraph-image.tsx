import { ImageResponse } from "next/og";
import { SITE } from "./metadata";

export const alt = SITE.NAME;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 80,
          background: SITE.COLORS.LIGHT,
          color: "#2c2c25",
        }}
      >
        <div style={{ fontSize: 96, letterSpacing: -2 }}>{SITE.NAME}</div>
        <div style={{ fontSize: 36, opacity: 0.75 }}>
          developer + designer + artist
        </div>
      </div>
    ),
    size,
  );
}
