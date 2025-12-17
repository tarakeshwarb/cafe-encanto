import React from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/logo.jpg';

const Header: React.FC = () => {
  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Menu', path: '/menu' },
    { label: 'Story', path: '/story' }
  ];

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: HEADER_STYLES }} />
      <header className="header">
        <div className="container header-content">
          <Link to="/" className="logo">
            <img src={logoImg} alt="Encanto Logo" className="logo-img" />
            <span>Encanto</span>
          </Link>
          <nav className="nav-desktop">
            {navItems.map((item) => (
              <Link 
                key={item.label}
                to={item.path}
                className="nav-link"
              >
                {item.label}
              </Link>
            ))}
            <Link 
              to="/menu"
              className="btn-order-header"
            >
              Order Online
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
};

const HEADER_STYLES = `
  .header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 50;
    transition: all 0.4s ease;
    padding: 1rem 0;
    background-color: rgba(248, 250, 248, 0.3);
    backdrop-filter: blur(16px);
    box-shadow: 0 4px 20px -5px rgba(0, 0, 0, 0.05);
  }

  .header-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-family: var(--font-serif);
    font-size: 2.25rem;
    font-weight: 400;
    color: var(--coffee-900);
    transition: color 0.3s ease;
  }

  .logo-img {
    width: 50px;
    height: 50px;
    object-fit: contain;
    display: block;
    border: 1px solid rgba(90, 61, 42, 0.2);
  }

  .nav-desktop {
    display: flex;
    gap: 2.5rem;
    align-items: center;
  }

  .nav-link {
    font-size: 0.875rem;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--coffee-800);
  }

  .btn-order-header {
    padding: 0.75rem 1.75rem;
    border-radius: 9999px;
    font-weight: 600;
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    background-color: var(--coffee-800);
    color: #fff;
    transition: all 0.2s;
  }
`;

export default Header;