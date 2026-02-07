import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBadges from './components/TrustBadges';
import FeaturesList from './components/FeaturesList';
import PricingBento from './components/PricingBento';
import PhysicalDigitalLoop from './components/PhysicalDigitalLoop';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustBadges />
      <PhysicalDigitalLoop />
      <FeaturesList />
      <PricingBento />
      <Footer />
    </>
  );
}

export default App;
