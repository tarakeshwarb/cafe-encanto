import React from 'react';
import { Leaf, Sparkles, Heart } from 'lucide-react';
import storyImg from '../assets/ss.jpg';

const About: React.FC = () => {
  return (
    <section className="about-section">
      <style dangerouslySetInnerHTML={{ __html: ABOUT_STYLES }} />
      <div className="container">
        
        <div className="about-header text-center">
          <span className="about-subtitle">The Magic Within</span>
          <h1 className="about-title">
            Discover the <br/>
            <span className="text-italic">Encanto</span>
          </h1>
        </div>

        <div className="about-container">
          <div className="about-text">
            <h2 className="about-heading">A Place of Charm</h2>
            <p>
              "Encanto" translates to charm, allure, or spell. It is that indefinable quality that makes a moment feel special. Founded in 2024, Encanto Cafe was built on the belief that a coffee shop should be more than just a caffeine stop—it should be a place where the ordinary world fades away.
            </p>
            <p>
              Nestled in the city but hidden from its noise, we blend the warmth of traditional hospitality with the precision of modern brewing. We believe that every cup we serve casts a gentle spell, offering a brief, beautiful pause in your busy day. Whether you're here for the single-origin pour-over or the atmosphere, you are part of our magic.
            </p>
          </div>
          <div className="about-image-wrapper">
             <img src={storyImg} alt="Encanto Cafe" className="about-img" />
          </div>
        </div>

        <div className="values-container">
          <div className="value-card">
            <div className="value-icon"><Leaf /></div>
            <h3>Rooted in Nature</h3>
            <p>We source beans that honor the earth, supporting farmers who grow with respect for the land.</p>
          </div>
          <div className="value-card">
            <div className="value-icon"><Sparkles /></div>
            <h3>Daily Alchemy</h3>
            <p>Transforming water and beans into liquid gold. We take the craft of coffee seriously, so you can sip joyfully.</p>
          </div>
          <div className="value-card">
            <div className="value-icon"><Heart /></div>
            <h3>Warmth & Soul</h3>
            <p>A space where everyone belongs. Encanto is your third place—your living room away from home.</p>
          </div>
        </div>

      </div>
    </section>
  );
};

const ABOUT_STYLES = `
  .about-section {
    padding: 8rem 0;
    background-color: var(--coffee-50);
    min-height: 100vh;
  }
  
  .about-header {
    margin-bottom: 5rem;
  }

  .about-subtitle {
    color: var(--coffee-500);
    text-transform: uppercase;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.2em;
    margin-bottom: 1rem;
    display: block;
    font-family: var(--font-sans);
  }

  .about-title {
    font-size: 5rem;
    color: var(--coffee-900);
    line-height: 1.1;
  }

  .about-title span {
    color: var(--coffee-600);
    font-family: var(--font-serif);
  }
  
  .about-container {
    display: flex;
    gap: 4rem;
    align-items: center;
    margin-bottom: 6rem;
  }

  .about-container > div {
    flex: 1;
  }

  .about-text {
    font-size: 1.1rem;
    color: var(--coffee-700);
    line-height: 1.8;
  }

  .about-text p {
    margin-bottom: 1.5rem;
  }

  .about-heading {
    font-family: var(--font-serif);
    font-size: 2.5rem;
    color: var(--coffee-800);
    margin-bottom: 1.5rem;
  }
  
  .about-image-wrapper {
    border-radius: 1rem;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(0,0,0,0.2), 0 0 30px rgba(0,0,0,0.15);
  }

  .about-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .values-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
  }

  .value-card {
    background-color: #fff;
    padding: 2.5rem;
    border-radius: 1rem;
    border: 1px solid var(--coffee-200);
    text-align: center;
    transition: transform 0.3s ease;
  }

  .value-card:hover {
    transform: translateY(-5px);
    border-color: var(--coffee-400);
  }

  .value-icon {
    width: 3rem;
    height: 3rem;
    background-color: var(--coffee-100);
    color: var(--coffee-800);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1.5rem;
  }

  .value-card h3 {
    font-family: var(--font-sans);
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--coffee-900);
    margin-bottom: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .value-card p {
    font-size: 0.9rem;
    color: var(--coffee-600);
    line-height: 1.6;
  }
`;

export default About;