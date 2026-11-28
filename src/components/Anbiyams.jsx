import React, { useMemo } from "react";
import { anbiyams } from "../data/anbiyams";
import { buildStreetDirectoryIndex } from "../data/anbiyamCoordinates";
import { useScrollReveal } from "../hooks/useScrollReveal";
import AnbiyamExplorer from "./anbiyams/AnbiyamExplorer";
import AnbiyamHero from "./anbiyams/AnbiyamHero";
import ParishQuoteBanner from "./anbiyams/ParishQuoteBanner";
import WaveDivider from "./anbiyams/WaveDivider";

const Anbiyams = () => {
  const sectionRef = useScrollReveal(0.05);

  const totalStreetEntries = useMemo(
    () => anbiyams.reduce((sum, item) => sum + item.streets.length, 0),
    []
  );

  const streetDirectory = useMemo(() => buildStreetDirectoryIndex(), []);

  const verifiedStreetCount = useMemo(
    () => streetDirectory.filter((loc) => loc.verified).length,
    [streetDirectory]
  );

  return (
    <section
      id="anbiyams"
      className="anbiyams-section"
      ref={sectionRef}
      aria-labelledby="anbiyams-heading"
    >
      <WaveDivider variant="top-ivory" />

      <AnbiyamHero
        totalAnbiyams={anbiyams.length}
        totalStreetEntries={totalStreetEntries}
        verifiedStreetCount={verifiedStreetCount}
      />

      <AnbiyamExplorer streetDirectory={streetDirectory} />

      <WaveDivider variant="quote-transition" />

      <ParishQuoteBanner />

      <WaveDivider variant="bottom-navy-gold" />
    </section>
  );
};

export default Anbiyams;
