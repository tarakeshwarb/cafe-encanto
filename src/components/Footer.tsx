import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer>
      <style dangerouslySetInnerHTML={{ __html: FOOTER_STYLES }} />
      
      <section className="info-section">
        <div className="container" style={{ maxWidth: '48rem' }}>
          <h2 className="text-serif" style={{ fontSize: '1.875rem', color: 'var(--coffee-900)' }}>Visit Us</h2>
          <div className="info-container">
              <div>
                <h3 className="info-title">Location</h3>
                <p>Rd 5 Adarsh Nagar Colony,<br /> Nagole, Hyderabad</p>
              </div>
              <div>
                <h3 className="info-title">Hours</h3>
                <p>Mon - Fri: 8am - 8pm<br/>Sat - Sun: 8am - 10pm</p>
              </div>
              <div>
                <h3 className="info-title">Contact</h3>
                <p>coffee@encanto.com<br/>888-123-4567</p>
              </div>
          </div>
        </div>
      </section>

        <div className="footer-bottom">
          <div className="container footer-content">
            <p>&copy;  Encanto. All rights reserved.</p>
            <div className="footer-links">
              <a href=" " className="footer-link">Instagram</a>
              <a href="#" className="footer-link">Twitter</a>
              <a href="#" className="footer-link">Privacy</a>
            </div>
          </div>
      </div>
    </footer>
  );
};

const FOOTER_STYLES = `
  .info-section {
    padding: 6rem 1.5rem;
    background-color: var(--coffee-100);
    text-align: center;
    }

  .info-title {
    font-weight: 700;
    text-transform: uppercase;
    font-size: 0.7rem;
    letter-spacing: 0.2em;
    margin-bottom: 1rem;
    color: var(--coffee-600);
    font-family: var(--font-sans);
    }

  .info-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 3rem;
    }

  .footer-bottom {
    background-color: var(--coffee-900);
    color: var(--coffee-400);
    padding: 2rem 0;
    border-top: 1px solid rgba(255, 255, 255, 0.03);
    font-size: 0.9rem;
    font-family: var(--font-sans);

    }

  .footer-content {
    display: flex;
    flex-direction: row;
    gap: 2rem;
    align-items: center;
    justify-content: space-between;
    }

  .footer-links {
    display: flex;
    gap: 2rem;
    }

  .footer-link {
    color: var(--coffee-400);
    text-decoration: none;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-weight: 600;
    font-size: 0.75rem;
    }

  .footer-link:hover {
    color: var(--coffee-100);
  }
`;

export default Footer;