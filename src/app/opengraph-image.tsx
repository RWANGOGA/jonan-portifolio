import { ImageResponse } from "next/og";
import { meta } from "@/lib/data";

export const alt = `${meta.name} — ${meta.title}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF8F5",
          padding: "72px 80px",
          position: "relative",
        }}
      >
        {/* Subtle top accent line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            backgroundColor: "#72B6AC",
          }}
        />

        {/* Header row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: 4,
              color: "#595B55",
              textTransform: "uppercase",
            }}
          >
            Portfolio
          </span>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 20,
              color: "#2F6F63",
              backgroundColor: "rgba(114,182,172,0.14)",
              border: "1px solid rgba(114,182,172,0.34)",
              borderRadius: 8,
              padding: "8px 18px",
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: "#2F6F63",
                display: "flex",
              }}
            />
            {meta.status}
          </span>
        </div>

        {/* Main content */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontSize: 78,
              fontWeight: 700,
              letterSpacing: -2.5,
              color: "#141414",
              lineHeight: 1.1,
            }}
          >
            {meta.name}
          </span>
          <span
            style={{
              marginTop: 16,
              fontSize: 38,
              fontWeight: 400,
              color: "#44473F",
              letterSpacing: -0.5,
            }}
          >
            {meta.title}
          </span>
          <span
            style={{
              marginTop: 28,
              fontSize: 26,
              color: "#595B55",
              lineHeight: 1.5,
              maxWidth: 920,
            }}
          >
            {meta.tagline}
          </span>
        </div>

        {/* Footer row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #E4E1DA",
            paddingTop: 28,
            fontSize: 22,
            color: "#595B55",
          }}
        >
          <span>{meta.location} · Remote</span>
          <span>github.com/RWANGOGA</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
