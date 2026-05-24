import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "Öncü İnşaat — Yapılan her şey, bir gün ayakta kalandır.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BG = "#FAFAF7";
const FG = "#0A0A0A";
const ACCENT = "oklch(0.48 0.20 27)";
const MUTED = "#6B6B66";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: BG,
          color: FG,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px 80px",
          fontFamily: "Georgia, 'Times New Roman', serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontSize: 30,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              fontWeight: 600,
              display: "flex",
            }}
          >
            ÖNCÜ
            <span style={{ color: ACCENT }}>.</span>
          </div>
          <div
            style={{
              fontSize: 18,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: MUTED,
            }}
          >
            Est. 2008 — Eskişehir
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 100,
            lineHeight: 0.94,
            letterSpacing: "-0.03em",
            maxWidth: 1040,
          }}
        >
          <div>Yapılan her şey,</div>
          <div>bir gün ayakta</div>
          <div style={{ display: "flex" }}>
            kalandır
            <span style={{ color: ACCENT }}>.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 16,
            color: MUTED,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            borderTop: `1px solid ${ACCENT}`,
            paddingTop: 22,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                display: "block",
                width: 36,
                height: 1,
                backgroundColor: MUTED,
              }}
            />
            oncuinsaat.com
          </div>
          <div>Konut · Ticari · Endüstri · Restorasyon</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
