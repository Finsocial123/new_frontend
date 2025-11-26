import React from "react";
import OurJourneyPhone from "./OurJourneyPhone";
import PinnedOurJourney from "./PinnedOurJourney";
import { useMediaQuery } from "react-responsive";

const OurJourneySection = () => {
  const isMonitor = useMediaQuery({ minWidth: 640 }); // monitor/tablet+

  return isMonitor ? <PinnedOurJourney /> : <OurJourneyPhone />;
};

export default OurJourneySection;
