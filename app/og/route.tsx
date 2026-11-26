import { ImageResponse } from "next/og";

const size = { width: 1200, height: 630 };

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#070B10",
          padding: "72px 80px",
          color: "#EDE8DF",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 24,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#6E7E8A",
          }}
        >
          <div style={{ display: "flex" }}>
            umbrella<span style={{ color: "#1FBF8F" }}>.</span>dev
          </div>
          <div style={{ display: "flex" }}>Conakry · Guinée</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 76,
              lineHeight: 1.06,
              letterSpacing: "-0.02em",
              maxWidth: 900,
            }}
          >
            Software engineer — architecture, production, encadrement.
          </div>
          <div style={{ fontSize: 26, color: "#93A2AE", display: "flex" }}>
            Mamadou Moustapha Diallo · Lead Team Frontend, Nimba Solution
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#6E7E8A",
            borderTop: "1px solid #1E2A35",
            paddingTop: 26,
          }}
        >
          <div style={{ display: "flex" }}>mbrella.dev</div>
          <div style={{ display: "flex" }}>9.6412° N, 13.5784° O</div>
        </div>
      </div>
    ),
    size,
  );
}
