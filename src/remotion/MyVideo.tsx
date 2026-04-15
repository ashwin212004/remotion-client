import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

export const MyVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // Rotate from 0 → 360 degrees over 100 frames
  const rotate = interpolate(frame, [0, 100], [0, 360]);

  return (
    <svg
      viewBox="0 0 100 100"
      width="600"
      height="600"
      style={{
        transform: `rotate(${rotate}deg)`,
      }}
    >
      <polygon points="50,10 90,90 10,90" fill="orange" />
    </svg>
  );
};
