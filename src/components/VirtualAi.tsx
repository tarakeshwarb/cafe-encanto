import React from 'react';

const VirtualAi: React.FC = () => {

  return (
    <section className="ai-section">
      <style dangerouslySetInnerHTML={{ __html: AI_STYLES }} />
      <div className="ai-bg-pattern" />
      
      <div className="container">
        <div className="ai-grid">
          <div>
            <h3 className="ai-title">Can't Decide?<br/>Let Us Help.
            </h3>
            <p className="ai-desc">
              Get personalized beverage recommendations based on what you're looking for. Our carefully selected menu has something perfect for every moment.
            </p>
          </div>

          <div className="ai-interface-wrapper">
            <div className="ai-interface">
              
            
              <div className="chat-box">
                <p style={{ color: 'var(--coffee-500)', textAlign: 'center' }}>Recommendations will appear here</p>
              </div>

              <div className="input-wrapper">
                <input
                  type="text"
                  placeholder="Ex: It's rainy and I need a hug..."
                  className="ai-input"
                  disabled
                />
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AI_STYLES = `
  .ai-section {
    padding: 8rem 0;
    background-color: var(--coffee-900);
    position: relative;
    overflow: hidden;
    color: #ffffff;
  }

  .ai-bg-pattern {
    position: absolute;
    inset: 0;
    opacity: 0.05;
    background-image: radial-gradient(var(--coffee-500) 1px, transparent 1px);
    background-size: 30px 30px;
  }

  .ai-grid {
    position: relative;
    z-index: 10;
    display: grid;
    grid-template-columns: 1fr 1.2fr;
    gap: 5rem;
    align-items: center;
  }

  .ai-title {
    font-size: 3.7rem;
    color: var(--coffee-50);
    margin-bottom: 1.5rem;
    line-height: 1.1;
  }

  .ai-desc {
    color: var(--coffee-300);
    font-size: 1.125rem;
    margin-bottom: 3rem;
    max-width: 32rem;
    line-height: 1.8;
    font-weight: 300;
  }

  .ai-interface-wrapper {
    position: relative;
  }

  .ai-interface {
    position: relative;
    background-color: rgba(255, 255, 255, 0.03);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 2rem;
    padding: 2.5rem;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  }

  .chat-box {
    min-height: 300px;
    background-color: rgba(0, 0, 0, 0.2);
    border-radius: 1.5rem;
    padding: 2rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-bottom: 2rem;
    border: 1px solid rgba(255,255,255,0.02);
  }

  .input-wrapper {
    position: relative;
  }

  .ai-input {
    width: 100%;
    background-color: rgba(0, 0, 0, 0.3);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 1.5rem;
    padding: 1.25rem 1.5rem;
    padding-right: 6rem;
    color: var(--coffee-50);
    font-size: 1rem;
    outline: none;
    transition: all 0.3s;
    font-family: var(--font-sans);
  }

  .ai-input::placeholder {
    color: var(--coffee-500);
  }
`;

export default VirtualAi;