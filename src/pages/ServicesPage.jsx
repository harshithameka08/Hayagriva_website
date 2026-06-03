import React, { useEffect } from 'react';
import ServicesHero from '../components/services/ServicesHero';
import ServiceCategories from '../components/services/ServiceCategories';
import ServiceGrid from '../components/services/ServiceGrid';
import ServiceFeatures from '../components/services/ServiceFeatures';
import ServiceCTA from '../components/services/ServiceCTA';

const ServicesPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <ServicesHero />
      <ServiceCategories />
      <ServiceGrid />
      <ServiceFeatures />
      <ServiceCTA />
    </main>
  );
};

export default ServicesPage;
