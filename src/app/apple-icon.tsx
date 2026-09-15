import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const fontsDir = join(process.cwd(), "src/assets/og-fonts");

const [clashSemibold, instrumentItalic] = await Promise.all([
  readFile(join(fontsDir, "ClashDisplay-Semibold.ttf")),
  readFile(join(fontsDir, "InstrumentSerif-Italic.ttf")),
]);

export default async function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "baseline",
          justifyContent: "center",
          background: "#0D0D12",
          color: "#F4F2EC",
          fontFamily: "Clash Display",
          fontWeight: 600,
          fontSize: 108,
        }}
      >
        A
        <span
          style={{
            fontFamily: "Instrument Serif",
            fontStyle: "italic",
            fontWeight: 400,
            color: "#C5E86C",
            fontSize: 92,
          }}
        >
          .
        </span>
      </div>
    ),
    {
      ...size,
      fonts: [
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
