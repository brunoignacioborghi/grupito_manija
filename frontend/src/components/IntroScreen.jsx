import { useEffect, useState } from "react";

import introVideo from "../assets/intro.mp4";

function IntroScreen({ onFinish }) {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);

      setTimeout(() => {
        onFinish();
      }, 1800);

    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#000",
        zIndex: 999999,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        opacity: fadeOut ? 0 : 1,
        transition: "opacity 1.8s ease",
      }}
    >
      <div
        style={{
            width: "820px",
            height: "820px",
            overflow: "hidden",
            transform: fadeOut
            ? "scale(0.9)"
            : "scale(1)",
            transition: "all 1.8s ease",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
        }}
        >
        <video
          autoPlay
          muted
          playsInline
          style={{
            width: "1000px",
            height: "1000px",
            objectFit: "contain",
            transform: "scale(0.88)",
            }}
                    >
          <source
            src={introVideo}
            type="video/mp4"
          />
        </video>
      </div>
    </div>
  );
}

export default IntroScreen;