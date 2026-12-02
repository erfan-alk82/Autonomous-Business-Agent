import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site";

export const alt = `${SITE_NAME}: agents that do the work, you make the calls`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social preview generated at build time; mirrors the hero (paper, ink, accent).
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#f8f6f1",
        color: "#26221f",
        fontFamily: "Georgia, serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, fontFamily: "sans-serif" }}>
        <div style={{ width: 40, height: 40, borderRadius: 10, background: "#26221f", display: "flex" }} />
        {SITE_NAME}
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 1.02, letterSpacing: -2 }}>
        <span>Agents that do the work.</span>
        <span style={{ display: "flex", gap: 22 }}>
          <span style={{ color: "#c2410c", fontStyle: "italic" }}>You</span> make the calls.
        </span>
      </div>
      <div style={{ display: "flex", fontSize: 26, color: "#6b625b", fontFamily: "sans-serif" }}>
        Open source · Rust · Python · Human-in-the-loop AI
      </div>
    </div>,
    size,
  );
}
