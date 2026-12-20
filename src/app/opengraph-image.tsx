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
          background: "radial-gradient(circle at 85% 15%, rgba(184,218,74,0.3), transparent 55%), #122906",
          color: "#F6F8EE",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <svg width="84" height="75" viewBox="0 0 68 61">
            <path d={MAZE_PATH} fill="#B8D94A" />
          </svg>
          <svg width="147" height="27" viewBox="0 0 119 22">
            <path d={WORDMARK_PATH} fill="#F6F8EE" fillRule="evenodd" />
          </svg>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2 }}>Digital Experiences.</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2, color: "#B8D94A" }}>Engineered for What&apos;s Next.</div>
        </div>
        <div style={{ fontSize: 24, color: "rgba(246,248,238,0.6)" }}>Websites · Web Apps · Mobile · Custom Software · Integrations</div>
      </div>
    ),
    size,
  );
}
