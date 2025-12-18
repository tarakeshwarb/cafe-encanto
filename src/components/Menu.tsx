import React from 'react';
import img1 from '../assets/1.jpg';
import img2 from '../assets/2.jpg';
import img3 from '../assets/3.jpg';
import img4 from '../assets/4.jpg';
import img5 from '../assets/5.jpg';
import img6 from '../assets/6.jpg';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  image: string;
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Nasi Goreng',
    description: 'Aromatic Indonesian rice with spices and vegetables.',
    image: img1
  },
  {
    id: '2',
    name: 'Peri Peri Chicken Skewers',
    description: 'Fiery spiced chicken grilled to smoky perfection.',
    image: img2
  },
  {
    id: '3',
    name: 'Moroccan Grilled Fish',
    description: 'Fresh fish with warm spices and herbs.',
    image: img3
  },
  {
    id: '4',
    name: 'Pizza Margherita',
    description: 'Classic pizza with mozzarella, basil, and tomato.',
    image: img4
  },
  {
    id: '5',
    name: 'Alfredo Pasta',
    description: 'Creamy pasta with rich Alfredo sauce.',
    image: img5
  },
  {
    id: '6',
    name: 'Chicken Shawarma Salad',
    description: 'Spiced chicken over fresh greens with tahini.',
    image: img6
  }
];

const Menu: React.FC = () => {

  return (
    <section id="menu" className="menu-section">
      <style dangerouslySetInnerHTML={{ __html: MENU_STYLES }} />
      <div className="bg-wrapper" >
        <div className="menu-bg-1" />
        <div className="menu-bg-2" />
        <div className="menu-bg-3" />
      </div>
      <div className="container relative">
        <div className="menu-header">
          <div className="menu-title-block">
            <span className="menu-subtitle">Our Menu</span>
            <h2 className="menu-title">
              Curated for the <br/><span className="text-italic">Discerning Palate</span>
            </h2>
          </div>
        </div>

        <div className="menu-container">
          {MENU_ITEMS.map((item) => (
            <div key={item.id} className="menu-card">
              <div className="menu-img-container">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="menu-img"
                />
              </div>
            
              <div>
                <h3 className="menu-item-name">
                  {item.name}
                </h3>
                <p className="menu-item-desc">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MENU_STYLES = `

.menu-section {
    padding: 8rem 0;
    position: relative;
    background-color: var(--coffee-50);
    overflow: hidden;
    min-height: 100vh;
    }
  .relative {
    position: relative;
    z-index: 1;
    }

  .menu-bg-1 {
    position: absolute;
    top: -10%;
    right: -15%;
    width: 600px;
    height: 600px;
    border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
    background-color: var(--coffee-400);
    }

  .menu-bg-2 {
    position: absolute;
    bottom: 30%;
    left: -20%;
    width: 600px;
    height: 600px;
    border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
    background-color: var(--coffee-300);

    }

  .menu-bg-3 {
    position: absolute;
    bottom: -10%;
    right: -5%;
    width: 450px;
    height: 450px;
    border-radius: 50% 50% 30% 70% / 50% 60% 40% 40%;
    background-color: var(--coffee-200);
    }

  .menu-header {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin-bottom: 5rem;
    text-align: center;
    gap: 2rem;
    }

  .menu-title-block {
    max-width: 40rem;
    }

  .menu-subtitle {
    color: var(--coffee-500);
    text-transform: uppercase;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.2em;
    margin-bottom: 1rem;
    display: block;
    font-family: var(--font-sans);
    }

  .menu-title {
    font-size: 5rem;
    color: var(--coffee-900);
    }

  .menu-title span {
    color: var(--coffee-600);
    display: block;
    font-size: 0.7em;
    margin-top: 0.5rem;
    }

  .menu-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4rem 2rem;
    }

  .menu-card {
    cursor: pointer;
    display: flex;
    flex-direction: column;
    }

  .menu-img-container {
    position: relative;
    aspect-ratio: 4 / 5;
    overflow: hidden;
    border-radius: 1rem;
    margin-bottom: 1.5rem;
    background-color: var(--coffee-50);
    }

  .menu-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.8s ;
    }

  .menu-card:hover .menu-img {
    transform: scale(1.1);
    }

  .menu-item-name {
    font-size: 1.75rem;
    font-family: var(--font-serif);
    font-weight: 400;
    color: var(--coffee-900);
    margin-bottom: 0.75rem;
    }

  .menu-item-desc {
    color: var(--coffee-500);
    font-size: 0.9rem;
    line-height: 1.6;
    }
`;

export default Menu;