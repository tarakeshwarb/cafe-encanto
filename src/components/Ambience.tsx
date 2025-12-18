import React from 'react';
import cc from '../assets/cc.avif';
import aa from '../assets/aa.avif';
import amd from '../assets/amd.avif';
import bb from '../assets/bb.avif';


const Ambience: React.FC = () => {
  return (
    <section className="section">
      <style dangerouslySetInnerHTML={{ __html: AMBIENCE_STYLES }} />
      <div className="container">
        <div className="a-header">
          <span className="subtitle">The Space</span>
          <h2 className="title">
          Industrial Chic <br />
            <span className="text-italic">Meets Cozy Comfort</span>
          </h2>
          <p className="desc">
            Designed to be your third place. Whether you need a quiet corner to work, 
            a communal table to connect, or a sunny spot to daydream, we've saved a seat for you.
          </p>
        </div>

        <div className="grid">
          <div className="card item-large">
            <img 
              src={amd}
              className="img"
            />
          </div>

          <div className="card item-wide">
            <img 
              src={cc} 
              alt="Cozy Window Seat" 
              className="img"
            />
          </div>

          <div className="card item-small-1">
            <img 
              src={aa}
              alt="Barista Pouring" 
              className="img"
            />
          </div>

          <div className="card item-small-2">
            <img 
              src={bb}
              alt="Coffee Detail" 
              className="img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const AMBIENCE_STYLES = `
  .section {
    padding: 8rem 0;
    background-color: var(--coffee-50); }
  
  .a-header {
    text-align: center;
    margin-bottom: 4rem;
    max-width: 800px;
    margin-left: auto;
    margin-right: auto;
  }

  .subtitle {
    color: var(--coffee-500);
    text-transform: uppercase;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.2em;
    margin-bottom: 1rem;
    display: block;
    font-family: var(--font-sans);
    }

  .title {
    font-size: 4rem;
    color: var(--coffee-900);
    margin-bottom: 1.5rem;
    line-height: 1.1;
    }

  .title span {
    color: var(--coffee-600);
    font-family: var(--font-serif); 
    }

  .desc {
    color: var(--coffee-600);
    font-size: 1.125rem;
    line-height: 1.8;

    max-width: 600px;
    margin: 0 auto;   
    }

  .grid {
    display: grid;
    grid-template-columns: 1.5fr 1fr 1fr;
    grid-template-rows: 300px 300px;
    gap: 1.5rem;
    }

  .card {
    border-radius: 1.5rem;
    overflow: hidden;
    cursor: pointer;
    }

  .item-large {
    grid-column: 1 / 2;
    grid-row: 1 / 3; }

  .item-wide {
    grid-column: 2 / 4;
    grid-row: 1 / 2;
    }

  .item-small-1 {
    grid-column: 2 / 3;
    grid-row: 2 / 3;
    }

  .item-small-2 {
    grid-column: 3 / 4;
    grid-row: 2 / 3;
     }

  .img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);

  }

  .card:hover .img {
    transform: scale(1.05);
  }

`;

export default Ambience;