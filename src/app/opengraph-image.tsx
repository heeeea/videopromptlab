import { ImageResponse } from "next/og";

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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#f7faf8",
          color: "#111827",
          padding: 72,
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "100%",
            border: "2px solid #111827",
            borderRadius: 16,
            padding: 48,
            background: "#ffffff",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 34, color: "#047857", fontWeight: 700 }}>
              VideoPromptLab
            </div>
            <div style={{ marginTop: 24, fontSize: 70, fontWeight: 800 }}>
              AI Video Prompt Generator
            </div>
            <div style={{ marginTop: 24, fontSize: 32, color: "#475569" }}>
              Kling AI, Runway, LTX Video, Pika, Veo and ComfyUI prompt packs
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
