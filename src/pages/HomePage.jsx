import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import AboutUs from '../components/AboutUs';
import Services from '../components/Services';
import Projects from '../components/Projects';
import Features from '../components/Features';
import Process from '../components/Process';
import CostEstimator from '../components/CostEstimator';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';

const HomePage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <Hero />
      <AboutUs />
      <Services />
      <Projects />
      <Features />
      <Process />
      <CostEstimator />
      <Testimonials />
      <CTA />
    </main>
  );
};

export default HomePage;
