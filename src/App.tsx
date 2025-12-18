
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import StoryPage from './pages/StoryPage';

function App() {
  return (
    <Router>
      <div className="app-container">
        <style dangerouslySetInnerHTML={{ __html: APP_STYLES }} />
        <Header />
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/story" element={<StoryPage />} />
        </Routes>
      </div>
    </Router>
  );
}

const APP_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Sacramento&display=swap');

  :root {
    --coffee-50: #f8faf8;
    --coffee-100: #eef2ef;
    --coffee-200: #dce5dd;
    --coffee-300: #b8c9bc;
    --coffee-400: #94ad9a;
    --coffee-500: #73907b;
    --coffee-600: #55705e;
    --coffee-700: #3d5245;
    --coffee-800: #2a3b31;
    --coffee-900: #1a2620;

    --font-sans: 'Inter', system-ui, -apple-system, sans-serif;
    --font-serif: 'Sacramento', cursive;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
   }

  body {
    font-family: var(--font-sans);
    background-color: var(--coffee-50);
    color: var(--coffee-900);
    line-height: 1.7;
   }

  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-serif);
    font-weight: 400;
    line-height: 1.2;
   }

  button {
    font-family: inherit;
    cursor: pointer;
    border: none;
    background: transparent; }

  img {
    display: block;
    max-width: 100%;
    height: auto;
    }

  a {
    text-decoration: none;
    color: inherit;
    }

  .app-container {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    }

  .main-content {
    flex-grow: 1;
    width: 100%;
    }

  .container {
    width: 1024px;
    margin: 0 auto;
    padding: 0 1.5rem;
    }
  
  
  .text-serif {
    font-family: var(--font-serif); }

  .text-italic {
    font-style: italic; }
`;

export default App;