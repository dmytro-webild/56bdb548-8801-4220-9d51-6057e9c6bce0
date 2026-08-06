import React from 'react';
import HeroSection from './HomePage/sections/Hero';
import AboutSection from './HomePage/sections/About';
import FeaturesSection from './HomePage/sections/Features';
import MenuSection from './HomePage/sections/Menu';
import MetricsSection from './HomePage/sections/Metrics';
import TestimonialsSection from './HomePage/sections/Testimonials';
import SocialProofSection from './HomePage/sections/SocialProof';
import FaqSection from './HomePage/sections/Faq';
import ContactSection from './HomePage/sections/Contact';

import PartnersSection from './HomePage/sections/Partners';

export default function HomePage(): React.JSX.Element {
  return (
    <>
      <HeroSection />
      <PartnersSection />

      <AboutSection />

      <FeaturesSection />

      <MenuSection />

      <MetricsSection />

      <TestimonialsSection />

      <SocialProofSection />

      <FaqSection />

      <ContactSection />
    </>
  );
}