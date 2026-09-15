import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Ashva — We build it right.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontsDir = join(process.cwd(), "src/assets/og-fonts");

const [clashMedium, clashSemibold, instrumentItalic] = await Promise.all([
  readFile(join(fontsDir, "ClashDisplay-Medium.ttf")),
  readFile(join(fontsDir, "ClashDisplay-Semibold.ttf")),
  readFile(join(fontsDir, "InstrumentSerif-Italic.ttf")),
]);

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0D0D12",
          padding: "80px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontFamily: "Clash Display",
            fontWeight: 500,
            fontSize: 76,
            color: "#F4F2EC",
            letterSpacing: "-2px",
          }}
        >
          We build it{" "}
          <span
            style={{
              fontFamily: "Instrument Serif",
              fontStyle: "italic",
              fontWeight: 400,
              color: "#C5E86C",
              marginLeft: 20,
            }}
          >
            right.
          </span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            marginTop: 56,
            fontFamily: "Clash Display",
            fontWeight: 600,
            fontSize: 44,
            color: "#F4F2EC",
          }}
        >
          Ashva
          <span
            style={{
              fontFamily: "Instrument Serif",
              fontStyle: "italic",
              fontWeight: 400,
              color: "#C5E86C",
            }}
          >
            .
          </span>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontFamily: "Clash Display",
            fontWeight: 500,
            fontSize: 22,
            letterSpacing: "4px",
            textTransform: "uppercase",
            color: "rgba(244,242,236,0.42)",
          }}
        >
          Odoo ERP Consultancy
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Clash Display", data: clashMedium, weight: 500, style: "normal" },
        { name: "Clash Display", data: clashSemibold, weight: 600, style: "normal" },
        {
          name: "Instrument Serif",
          data: instrumentItalic,
          weight: 400,
          style: "italic",
        },
      ],
    },
  );
}
