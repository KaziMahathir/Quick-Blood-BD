import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const dynamic = "force-static";
const size = { width: 64, height: 64 };

export async function GET() {
  const logo = await readFile(join(process.cwd(), "public/brand/header-nonprofit.png"));
  // Frame the transparent drop separately from the lettering, using the full tab height.
  const scale = size.height / 420;
  return new ImageResponse(
    <div style={{ display: "flex", width: 64, height: 64, justifyContent: "center" }}>
      <div style={{ display: "flex", width: 48, height: 64, overflow: "hidden" }}>
        <img
          alt=""
          src={`data:image/png;base64,${logo.toString("base64")}`}
          width={1536 * scale}
          height={1024 * scale}
          style={{ position: "absolute", left: -65 * scale, top: -294 * scale }}
        />
      </div>
    </div>,
    size,
  );
}
