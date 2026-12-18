import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { org } from "@/lib/data";

// Link-preview card shared by every opengraph-image route. 1200×630 is the size
// WhatsApp, Facebook, LinkedIn and X all crop cleanly.
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const logo = readFile(join(process.cwd(), "src/assets/irpo-logo.png")).then(
  (b) => `data:image/png;base64,${b.toString("base64")}`,
);

export async function ogCard(title: string) {
  const src = await logo;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#2f0706", color: "#f6f3e3" }}>
        <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "0 80px", gap: 64 }}>
          <div style={{ width: 300, height: 300, borderRadius: 300, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", border: "6px solid #cca74e", flexShrink: 0, overflow: "hidden" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} width={236} height={236} alt="" style={{ borderRadius: 236 }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: 6, color: "#cca74e" }}>IRPO</div>
            <div style={{ fontSize: 26, marginTop: 6, color: "#e9dfc4" }}>{org.name}</div>
            <div style={{ width: 96, height: 5, background: "#cca74e", marginTop: 34, marginBottom: 34 }} />
            <div style={{ fontSize: 58, fontWeight: 700, lineHeight: 1.12 }}>{title}</div>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 80px", height: 64, background: "#1e040b", fontSize: 22, color: "#e9dfc4" }}>
          <div style={{ display: "flex" }}>Human rights organisation · India</div>
          <div style={{ display: "flex" }}>Regd no. {org.regd}</div>
        </div>
        <div style={{ height: 10, background: "#617628", display: "flex" }} />
      </div>
    ),
    ogSize,
  );
}
