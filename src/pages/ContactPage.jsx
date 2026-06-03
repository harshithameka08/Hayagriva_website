import React, { useEffect } from 'react';
import ContactHero from '../components/contact/ContactHero';
import ContactMap from '../components/contact/ContactMap';
import ContactCTA from '../components/contact/ContactCTA';

const ContactPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <ContactHero />
      <ContactMap />
      <ContactCTA />
    </main>
  );
};

export default ContactPage;
