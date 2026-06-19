import { ImageResponse } from "next/og";

export const alt = "Featurely: Synthetic Human as a Service";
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
          justifyContent: "center",
          padding: "80px",
          background: "#0b0e14",
          color: "#f2efe9",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", color: "#998cff", fontSize: 26, letterSpacing: 6 }}>
          FEATURELY
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, marginTop: 28, lineHeight: 1.1 }}>
          Synthetic Human as a Service
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#9aa3b2", marginTop: 28, maxWidth: 980 }}>
          Understand the why behind every decision, at population scale.
        </div>
        <div style={{ display: "flex", gap: 40, marginTop: 56, fontSize: 28, color: "#ffb454" }}>
          <span>&lt;2% election error</span>
          <span>96.4% ranking accuracy</span>
          <span>13/13 winners called</span>
        </div>
      </div>
    ),
    size
  );
}
