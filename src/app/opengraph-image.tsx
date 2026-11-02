import { ImageResponse } from "next/og";

export const alt = "NegiFlow — One idea. A post for every channel. You approve it.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CHANNELS = ["LinkedIn", "Facebook", "Instagram"];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#f8fafc",
          color: "#0f172b",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#ff6900" }} />
          <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.5 }}>NegiFlow</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: -2.5,
              maxWidth: 940,
            }}
          >
            One idea. A post for every channel. You approve it.
          </div>
          <div style={{ fontSize: 30, color: "#45556c", maxWidth: 900, lineHeight: 1.35 }}>
            AI writes your social posts in your business&rsquo;s own voice. Nothing goes out until
            you say so.
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {CHANNELS.map((channel) => (
            <div
              key={channel}
              style={{
                display: "flex",
                padding: "10px 18px",
                borderRadius: 10,
                border: "2px solid #e2e8f0",
                background: "#ffffff",
                fontSize: 22,
                fontWeight: 600,
              }}
            >
              {channel}
            </div>
          ))}
          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              borderRadius: 10,
              background: "#ff6900",
              color: "#0f172b",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            Approved
          </div>
        </div>
      </div>
    ),
    size,
  );
}
