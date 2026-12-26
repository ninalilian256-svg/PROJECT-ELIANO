import { ImageResponse } from "next/og";
import { MAZE_PATH, WORDMARK_PATH } from "@/components/brand/maze";

export const alt = "ELIANO — Digital Experiences. Engineered for What's Next.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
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
          background:
            "radial-gradient(circle at 84% 16%, rgba(34,231,255,0.32), transparent 45%), radial-gradient(circle at 12% 104%, rgba(23,71,255,0.6), transparent 55%), #05081C",
          color: "#EDF5FF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <svg width="84" height="75" viewBox="0 0 68 61">
              <path d={MAZE_PATH} fill="#22E7FF" />
            </svg>
            <svg width="147" height="27" viewBox="0 0 119 22">
              <path d={WORDMARK_PATH} fill="#EDF5FF" fillRule="evenodd" />
            </svg>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 20,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "rgba(237,245,255,0.7)",
            }}
          >
            <div style={{ width: 14, height: 14, background: "#FF5A1F", transform: "rotate(45deg)" }} />
            Software Development Studio
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 78, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>Digital Experiences.</div>
          <div style={{ fontSize: 78, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2, color: "#22E7FF" }}>
            Engineered for What&apos;s Next.
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 24, color: "rgba(237,245,255,0.65)" }}>
          <div style={{ width: 56, height: 5, background: "linear-gradient(90deg, #22E7FF, #1747FF 55%, #FF5A1F)" }} />
          Websites · Web Apps · Mobile · Custom Software · Integrations
        </div>
      </div>
    ),
    size,
  );
}
