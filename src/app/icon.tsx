import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

const clashSemibold = await readFile(
  join(process.cwd(), "src/assets/og-fonts/ClashDisplay-Semibold.ttf"),
);

export default async function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0D0D12",
          color: "#F4F2EC",
          fontFamily: "Clash Display",
          fontWeight: 600,
          fontSize: 22,
        }}
      >
        A
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Clash Display", data: clashSemibold, weight: 600, style: "normal" },
      ],
    },
  );
}
