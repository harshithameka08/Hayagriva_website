import React, { useEffect } from 'react';
import AboutHero from '../components/about/AboutHero';
import AboutTrust from '../components/about/AboutTrust';
import AboutValues from '../components/about/AboutValues';
import AboutMissionVision from '../components/about/AboutMissionVision';
import AboutJourney from '../components/about/AboutJourney';
import AboutTeam from '../components/about/AboutTeam';
import AboutCTA from '../components/about/AboutCTA';

const AboutPage = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <AboutHero />
      <AboutTrust />
      <AboutValues />
      <AboutMissionVision />
      <AboutTeam />
      <AboutCTA />
    </main>
  );
};

export default AboutPage;
