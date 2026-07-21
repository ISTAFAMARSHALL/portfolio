import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Istafa Anthony Marshall — Front-End Developer & Product Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ height: "100%", width: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px", color: "#f6f8ff", background: "linear-gradient(135deg, #070b13 15%, #121b35 100%)" }}><div style={{ display: "flex", color: "#66e3ff", fontSize: 28, letterSpacing: 4 }}>CODE BY ISTAFA</div><div style={{ display: "flex", flexDirection: "column" }}><div style={{ display: "flex", fontSize: 76, fontWeight: 800, letterSpacing: -4 }}>Istafa Anthony Marshall</div><div style={{ display: "flex", marginTop: 22, color: "#aab4cc", fontSize: 36 }}>Front-End Developer &amp; Product Builder</div></div><div style={{ display: "flex", color: "#9c7cff", fontSize: 24 }}>Websites · landing pages · app experiences</div></div>, size);
}
