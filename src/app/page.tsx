"use client";

import { useState } from "react";
import { renderMediaOnWeb } from "@remotion/web-renderer";
import { MyVideo } from "../remotion/MyVideo";

export default function Page() {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRender = async () => {
    setLoading(true);

    try {
      const result = await renderMediaOnWeb({
        composition: {
          id: "my-composition",
          component: MyVideo,
          durationInFrames: 100,
          fps: 24,
          width: 1980,
          height: 1080,
          calculateMetadata: null,
        },
        inputProps: {},
      });

      const blob = await result.getBlob();
      const url = URL.createObjectURL(blob);

      setVideoUrl(url);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  // ✅ DOWNLOAD FUNCTION
  const handleDownload = () => {
    if (!videoUrl) return;

    const a = document.createElement("a");
    a.href = videoUrl;
    a.download = "remotion-video.mp4"; // filename
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div style={{ padding: 20 }}>
      <button onClick={handleRender} className="bg-white">
        {loading ? "Rendering..." : "Render Video"}
      </button>

      {videoUrl && (
        <div style={{ marginTop: 20 }}>
          <video src={videoUrl} controls width={300} />

          {/* ✅ DOWNLOAD BUTTON */}
          <button
            onClick={handleDownload}
            style={{
              marginTop: 10,
              padding: "8px 12px",
              background: "white",
              color: "black",
              borderRadius: 6,
            }}
          >
            Download Video
          </button>
        </div>
      )}
    </div>
  );
}
