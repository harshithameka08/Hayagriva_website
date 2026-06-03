import React, { useEffect } from 'react';
import DesignIdeasHero from '../components/design-ideas/DesignIdeasHero';
import DesignIdeasGallery from '../components/design-ideas/DesignIdeasGallery';
import CTA from '../components/CTA';

const DesignIdeasPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <DesignIdeasHero />
      <DesignIdeasGallery />
      <CTA />
    </main>
  );
};

export default DesignIdeasPage;
