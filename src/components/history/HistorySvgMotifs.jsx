import React from "react";

/**
 * Custom architectural line drawing of a classic Catholic church facade
 * with bell tower, rose windows, arched portal, and steps.
 */
export const ChurchArchitectureSvg = ({ className = "" }) => (
  <svg
    className={`history-arch-svg ${className}`}
    viewBox="0 0 560 380"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Top Cross & Bell Spire */}
    <path
      className="history-draw-path"
      d="M280 18V54M266 30H294"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      className="history-draw-path"
      d="M224 114L280 58L336 114M216 114H344"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Central Tower & Side Nave Roofs */}
    <path
      className="history-draw-path"
      d="M228 114V322M332 114V322M116 196L228 144M444 196L332 144M124 192V322M436 192V322"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Rose Window & Side Oculus */}
    <circle className="history-draw-path" cx="280" cy="166" r="28" stroke="currentColor" strokeWidth="1.75" />
    <circle className="history-draw-path" cx="280" cy="166" r="10" stroke="currentColor" strokeWidth="1.4" />
    <path
      className="history-draw-path"
      d="M280 138V194M252 166H308M260 146L300 186M300 146L260 186"
      stroke="currentColor"
      strokeWidth="1.15"
    />
    <circle className="history-draw-path" cx="174" cy="222" r="16" stroke="currentColor" strokeWidth="1.5" />
    <circle className="history-draw-path" cx="386" cy="222" r="16" stroke="currentColor" strokeWidth="1.5" />
    {/* Facade Cross & Gothic Arched Portal */}
    <path
      className="history-draw-path"
      d="M280 210V232M272 218H288"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      className="history-draw-path"
      d="M250 322V264C250 248 263 238 280 232C297 238 310 248 310 264V322"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <path
      className="history-draw-path"
      d="M262 322V270C262 258 270 250 280 246C290 250 298 258 298 270V322M280 246V322"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    {/* Side Lancet Windows */}
    <path
      className="history-draw-path"
      d="M160 302V264C160 256 167 250 174 246C181 250 188 256 188 264V302H160Z"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      className="history-draw-path"
      d="M372 302V264C372 256 379 250 386 246C393 250 400 256 400 264V302H372Z"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    {/* Sanctuary Steps */}
    <path
      className="history-draw-path"
      d="M110 322H450M218 332H342M206 342H354M194 352H366M180 362H380"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Subtle stained-glass geometric pattern inspired by heritage lancet arches and rose motifs.
 */
export const StainedGlassLatticeSvg = ({ className = "" }) => (
  <svg
    className={`history-stained-svg ${className}`}
    viewBox="0 0 420 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Twin Arched Tracery */}
    <path
      d="M130 248V92C130 48 166 16 210 16C254 16 290 48 290 92V248"
      stroke="currentColor"
      strokeWidth="1.35"
    />
    <path
      d="M148 248V102C148 70 176 48 205 48V248M272 248V102C272 70 244 48 215 48V248"
      stroke="currentColor"
      strokeWidth="1.15"
    />
    {/* Side Rose Medallions */}
    <circle cx="66" cy="130" r="42" stroke="currentColor" strokeWidth="1.25" />
    <circle cx="66" cy="130" r="18" stroke="currentColor" strokeWidth="1" />
    <path d="M66 88V172M24 130H108M36 100L96 160M96 100L36 160" stroke="currentColor" strokeWidth="0.9" />
    <circle cx="354" cy="130" r="42" stroke="currentColor" strokeWidth="1.25" />
    <circle cx="354" cy="130" r="18" stroke="currentColor" strokeWidth="1" />
    <path d="M354 88V172M312 130H396M324 100L384 160M384 100L324 160" stroke="currentColor" strokeWidth="0.9" />
    {/* Diamond Leaded Grid */}
    <path
      d="M148 118L176 146L148 174M205 118L177 146L205 174M215 118L243 146L215 174M272 118L244 146L272 174"
      stroke="currentColor"
      strokeWidth="1"
    />
    <path d="M12 248H408M12 16H408" stroke="currentColor" strokeWidth="0.85" strokeDasharray="4 6" />
  </svg>
);

/**
 * Classical antique-gold scroll & cross flourish divider.
 */
export const HeritageFlourishDivider = ({ className = "" }) => (
  <div className={`history-flourish-wrap ${className}`} aria-hidden="true">
    <svg
      className="history-flourish-svg"
      viewBox="0 0 360 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M180 6V24M172 13H188"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M170 25C154 22 142 35 124 31C104 26 92 17 64 21C42 24 26 27 14 23C6 20 8 11 16 14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M190 25C206 22 218 35 236 31C256 26 268 17 296 21C318 24 334 27 346 23C354 20 352 11 344 14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="6" cy="22" r="2.2" fill="currentColor" />
      <circle cx="354" cy="22" r="2.2" fill="currentColor" />
    </svg>
  </div>
);

/**
 * Layered ivory, antique-gold, and deep-navy curved wave transitions.
 */
export const HistoryWaveTransition = ({ variant = "top-ivory" }) => {
  if (variant === "top-ivory") {
    return (
      <div className="history-wave-wrap history-wave-top" aria-hidden="true">
        <svg className="history-wave-svg" viewBox="0 0 1440 84" preserveAspectRatio="none">
          <path
            d="M0,42 C320,82 640,8 980,46 C1200,70 1340,26 1440,36 L1440,84 L0,84 Z"
            fill="rgba(180, 154, 106, 0.24)"
          />
          <path
            d="M0,54 C360,12 720,82 1120,34 C1280,15 1370,38 1440,52 L1440,84 L0,84 Z"
            fill="#F8F7F3"
          />
        </svg>
      </div>
    );
  }

  // bottom-navy-gold: sweeping layered deep navy & antique gold waves closing into white
  return (
    <div className="history-wave-wrap history-wave-bottom" aria-hidden="true">
      <svg className="history-wave-svg history-wave-svg-tall" viewBox="0 0 1440 140" preserveAspectRatio="none">
        <path
          d="M0,46 C340,104 680,14 1040,66 C1230,94 1355,44 1440,22 L1440,140 L0,140 Z"
          fill="#B49A6A"
          fillOpacity="0.55"
        />
        <path
          d="M0,62 C360,8 720,108 1110,48 C1275,24 1370,50 1440,68 L1440,140 L0,140 Z"
          fill="#192F46"
        />
        <path
          d="M0,100 C400,62 780,130 1160,92 C1305,78 1385,96 1440,108 L1440,140 L0,140 Z"
          fill="#FFFFFF"
        />
      </svg>
    </div>
  );
};
