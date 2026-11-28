import React from "react";
import HistoryClosingBanner from "./history/HistoryClosingBanner";
import HistoryHero from "./history/HistoryHero";
import HistoryIntro from "./history/HistoryIntro";
import { HistoryWaveTransition } from "./history/HistorySvgMotifs";
import HistoryTimeline from "./history/HistoryTimeline";

const History = ({ isLandingPreview = false }) => {
  return (
    <section
      id="history"
      className="history-section"
      aria-labelledby="history-heading"
    >
      <HistoryHero isLandingPreview={isLandingPreview} />

      {!isLandingPreview && (
        <>
          <HistoryIntro />

          <HistoryTimeline />

          <HistoryClosingBanner />

          <HistoryWaveTransition variant="bottom-navy-gold" />
        </>
      )}
    </section>
  );
};

export default History;
