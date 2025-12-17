import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import heroImage from '../assets/amb.avif';

const Hero: React.FC = () => {
  const navigate = useNavigate();
  return (
    <section className="hero-section">
      <style dangerouslySetInnerHTML={{ __html:STYLES }} />
    
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'hidden', zIndex: 0 }}>
        <div className="hero-bg-1" />
        <div className="hero-bg-2" />
      </div>

      <div className="container">
        <div className="hero-container">
          <div className="hero-text-content" style={{ order: 1 }}>
            <h1 className="hero-heading">
              Taste the <br />
              <span className="text-italic">Extraordinary</span>
            </h1>
            
            <p className="hero-desc">
              Step into Encanto, where charm fills the air and the outside world fades away. We blend warmth, hospitality, and artistry to create a sanctuary where every visit feels magical.
            </p>

            <div className="hero-actions">
              <button 
                onClick={() => navigate('/menu')}
                className="btn btn-primary"
              >
                Order Now
                <ArrowRight className="icon-sm" />
              </button>
              <button className="btn btn-outline">
                Our Process
              </button>
            </div>
          </div>

       
          <div className="hero-visual" style={{ order: 2 }}>
            <div className="hero-image-wrapper">
              <img 
                src={heroImage}
                alt="Main Hall" 
                className="hero-img"
              />

             
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const STYLES = `
  .hero-section {
    position: relative;
    min-height: 90vh;
    display: flex;
    align-items: center;
    background-color: var(--coffee-50);
    overflow: hidden;
    padding-top: 8rem;
    padding-bottom: 4rem;
  }

  .hero-bg-1 {
    position: absolute;
    top: -20%;
    left: -10%;
    width: 800px;
    height: 800px;
    border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
    background-color: var(--coffee-200);
    opacity: 0.9;
    z-index: 0;
  }

  .hero-bg-2 {
    position: absolute;
    bottom: -10%;
    right: -10%;
    width: 700px;
    height: 700px;
    border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
    background-color: var(--coffee-300);
    opacity: 0.4;
    z-index: 0;
  }

  .hero-container {
    display: flex;
    gap: 6rem;
    position: relative;
    z-index: 1;
    align-items: center;
  }

  .hero-container > div:first-child {
    flex: 1.1;
  }

  .hero-container > div:last-child {
    flex: 0.9;
  }

  .hero-text-content {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2rem;
  }

  .hero-heading {
    font-size: 7rem;
    color: var(--coffee-900);
    line-height: 1.1;
  }

  .hero-heading span {
    color: var(--coffee-600);
    font-family: var(--font-serif);
    display: block;
    font-size: 0.8em;
  }

  .hero-desc {
    font-size: 1.125rem;
    line-height: 1.8;
    color: var(--coffee-600);
    max-width: 30rem;
    font-weight: 300;
  }

  .hero-actions {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    margin-top: 1rem;
  }

  .hero-image-wrapper {
    position: relative;
    z-index: 10;
    border-radius: 12rem 12rem 0 0;
    overflow: hidden;
    box-shadow: 0 30px 60px -15px rgba(26, 38, 32, 0.2);
  }

  .hero-img {
    width: 100%;
    height: 750px;
    object-fit: cover;
  }


  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    padding: 1rem 2.5rem;
    border-radius: 2rem;
    font-weight: 500;
    font-size: 0.95rem;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    font-family: var(--font-sans);
    transition: all 0.3s ease;
  }

  .btn-primary {
    background-color: var(--coffee-800);
    color: var(--coffee-50);
    box-shadow: 0 4px 15px rgba(42, 59, 49, 0.3);
  }

  .btn-primary:hover {
    background-color: var(--coffee-700);
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(42, 59, 49, 0.4);
  }

  .btn-outline {
    border: 1px solid var(--coffee-300);
    color: var(--coffee-800);
    background-color: transparent;
  }

  .btn-outline:hover {
    border-color: var(--coffee-800);
    background-color: var(--coffee-50);
  }

  .icon-sm {
    width: 1rem;
    height: 1rem;
  }
`;

export default Hero;