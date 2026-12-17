import { ImageResponse } from "next/og";
import { person } from "@/lib/content";

export const alt = `${person.name}, ${person.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
          background: "#1737e6",
          color: "#fff",
        }}
      >
        <div style={{ fontSize: 112, letterSpacing: -4 }}>{person.name}</div>
        <div style={{ display: "flex", marginTop: 28 }}>
          <div style={{ background: "#e2ff3d", color: "#0a1033", fontSize: 42, padding: "12px 24px" }}>
            {person.title}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
