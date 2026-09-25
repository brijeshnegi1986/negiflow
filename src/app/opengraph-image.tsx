import { ImageResponse } from "next/og";

export const alt = "NegiFlow — Stop doing work that AI can handle.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STEPS = ["Customer enquiry", "AI understands", "Business rules", "Your tools", "Human approval", "Response sent"];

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
          color: "#1e2235",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#d97706" }} />
          <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.5 }}>NegiFlow</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.04, letterSpacing: -2.5, maxWidth: 900 }}>
            Stop doing work that AI can handle.
          </div>
          <div style={{ fontSize: 30, color: "#334155", maxWidth: 900, lineHeight: 1.35 }}>
            Practical AI agents and automated workflows, designed around your business and implemented for you.
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          {STEPS.map((step, i) => (
            <div key={step} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  display: "flex",
                  padding: "10px 16px",
                  borderRadius: 10,
                  border: i === 1 ? "2px solid #1a6fd4" : "2px solid #e2e8f0",
                  background: i === 1 ? "rgba(26,111,212,0.08)" : "#ffffff",
                  fontSize: 20,
                  fontWeight: 600,
                }}
              >
                {step}
              </div>
              {i < STEPS.length - 1 && <div style={{ width: 14, height: 2, background: "#1a6fd4" }} />}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
