import { ImageResponse } from "next/og";

export const alt = "Dhidroid Labs — React Native and Next.js apps for founders";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "76px", background: "#f5f5f2", color: "#262323", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", fontSize: 30, letterSpacing: "-1px" }}>Dhidroid <span style={{ color: "#315c54", marginLeft: 8 }}>Labs</span></div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 960 }}>
        <div style={{ fontSize: 65, lineHeight: 1.08, fontWeight: 700 }}>React Native and Next.js apps</div>
        <div style={{ display: "flex", fontSize: 65, lineHeight: 1.08, color: "#315c54", fontWeight: 700 }}>for founders.</div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 27, color: "#625e59" }}>Mobile products, web platforms and practical AI workflows.</div>
      </div>
      <div style={{ display: "flex", fontSize: 22, color: "#625e59" }}>Independent product engineering studio · Chennai, India</div>
    </div>,
    { ...size },
  );
}
