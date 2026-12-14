import { ImageResponse } from "next/og";

export const alt = "Ashwini Raut, Software Developer";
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
          justifyContent: "space-between",
          background: "#F5F2EA",
          color: "#242424",
          padding: "64px 72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, textTransform: "uppercase" }}>
          Ashwini Raut
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 68, lineHeight: 1, letterSpacing: -2 }}>
            Building digital experiences
          </div>
          <div style={{ display: "flex", marginTop: 8, fontSize: 68, lineHeight: 1, color: "#E64B35" }}>
            with purpose.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 2, textTransform: "uppercase" }}>
          Software Developer
        </div>
      </div>
    ),
    { ...size },
  );
}
