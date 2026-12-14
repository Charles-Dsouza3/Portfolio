import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "#07090e",
        backgroundImage:
          "linear-gradient(rgba(136,173,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(136,173,255,0.12) 1px, transparent 1px)",
        backgroundSize: "44px 44px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontSize: 20,
          letterSpacing: 4,
          textTransform: "uppercase",
          color: "#88adff",
          marginBottom: 28,
        }}
      >
        <div style={{ width: 28, height: 1, background: "#88adff" }} />
        Navi Mumbai, India
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 92,
          fontWeight: 600,
          color: "#f6f8ff",
        }}
      >
        {profile.firstName}&nbsp;
        <span
          style={{ color: "#88adff", fontStyle: "italic", fontWeight: 400 }}
        >
          {profile.lastName}
        </span>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 28,
          color: "#a8b4c4",
          marginTop: 20,
        }}
      >
        {profile.role}
      </div>
    </div>,
    { ...size },
  );
}
