import React from "react";

/**
 * Layered organic SVG wave transitions in Warm Ivory (#F8F7F3),
 * Antique Gold (#B49A6A), and Deep Navy (#192F46).
 */
const WaveDivider = ({ variant = "top-ivory" }) => {
  if (variant === "top-ivory") {
    return (
      <div className="anbiyam-wave-wrap anbiyam-wave-top" aria-hidden="true">
        <svg
          className="anbiyam-wave-svg"
          viewBox="0 0 1440 88"
          preserveAspectRatio="none"
        >
          <path
            d="M0,48 C280,84 520,10 860,44 C1120,70 1290,26 1440,42 L1440,88 L0,88 Z"
            fill="rgba(180, 154, 106, 0.22)"
          />
          <path
            d="M0,56 C320,16 640,88 1020,40 C1220,15 1345,42 1440,54 L1440,88 L0,88 Z"
            fill="#F8F7F3"
          />
        </svg>
      </div>
    );
  }

  if (variant === "quote-transition") {
    return (
      <div className="anbiyam-wave-wrap anbiyam-wave-mid" aria-hidden="true">
        <svg
          className="anbiyam-wave-svg"
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
        >
          <path
            d="M0,32 C340,76 680,6 1060,46 C1250,66 1355,38 1440,24 L1440,84 L0,84 Z"
            fill="rgba(180, 154, 106, 0.25)"
          />
          <path
            d="M0,44 C380,8 720,74 1110,34 C1265,18 1365,36 1440,48 L1440,84 L0,84 Z"
            fill="#F3EFE6"
          />
        </svg>
      </div>
    );
  }

  // bottom-navy-gold: layered antique-gold & deep navy curve finishing back into white
  return (
    <div className="anbiyam-wave-wrap anbiyam-wave-bottom" aria-hidden="true">
      <svg
        className="anbiyam-wave-svg anbiyam-wave-svg-tall"
        viewBox="0 0 1440 128"
        preserveAspectRatio="none"
      >
        <path
          d="M0,28 C320,92 640,8 980,58 C1200,90 1345,38 1440,22 L1440,128 L0,128 Z"
          fill="#B49A6A"
          fillOpacity="0.48"
        />
        <path
          d="M0,48 C360,4 720,98 1100,44 C1270,20 1370,46 1440,62 L1440,128 L0,128 Z"
          fill="#192F46"
        />
        <path
          d="M0,92 C390,56 760,122 1140,84 C1290,70 1380,86 1440,98 L1440,128 L0,128 Z"
          fill="#FFFFFF"
        />
      </svg>
    </div>
  );
};

export default WaveDivider;
