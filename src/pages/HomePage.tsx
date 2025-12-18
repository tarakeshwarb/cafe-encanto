import React from 'react';
import Hero from '../components/Hero';
import Ambience from '../components/Ambience';
import VirtualAi from '../components/VirtualAi';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <Ambience />
      <VirtualAi />
      <Footer />
      
    </>
  );
};

export default HomePage;
