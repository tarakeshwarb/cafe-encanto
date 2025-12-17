import React from 'react';
import Story from '../components/Story';
import Footer from '../components/Footer';

const StoryPage: React.FC = () => {
  return (
    <main className="main-content">
      <Story />
      <Footer />
    </main>
  );
};

export default StoryPage;
