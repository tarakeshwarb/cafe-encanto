import React from 'react';
import Menu from '../components/Menu';
import VirtualAi from '../components/VirtualAi';
import Footer from '../components/Footer';

const MenuPage: React.FC = () => {
  return (
    <main className="main-content">
      <Menu />
      <VirtualAi />
      <Footer />
      
    </main>
  );
};

export default MenuPage;
