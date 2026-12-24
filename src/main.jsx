
import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

function App() {
  return (
    <main className="page">
      <header className="topbar">
        <span className="spark">✳</span>
        <span className="top-label">A NEW WEBSITE IS ON ITS WAY</span>
      </header>

      <section className="hero">
        <div className="brand">
          <img
            className="logo wide"
            src="/logos/logo.png"
            alt="United Humans logo"
          />
        </div>

        <div className="rule"><span>✦</span></div>

        <p className="eyebrow">A new chapter begins</p>

        <h1>Something meaningful is coming.</h1>

        <p className="description">
          We are preparing a new space. Please check back soon.
        </p>

        <div className="status">
          <i></i> LAUNCHING SOON
        </div>

        {/* United Humans Introduction Video */}
        <section className="video-section">
          <div className="video-heading">
            <span>DISCOVER OUR JOURNEY</span>
            <h2>A little glimpse of what's coming.</h2>
          </div>

        
<div className="video-wrapper">
  <iframe
  src="https://www.youtube.com/embed/g5TZ7VE_rQQ?si=hWSfZjrivhC1fg2g"
  title="United Humans Introduction Video"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  referrerPolicy="strict-origin-when-cross-origin"
  allowFullScreen
></iframe>
</div>

        </section>

        <a
          className="contact"
          href="mailto:annofbo.official@gmail.com"
        >
          <span className="arrow">↗</span>
          <span>
            <small>FOR ENQUIRIES</small>
            <strong>annofbo.official@gmail.com</strong>
          </span>
        </a>
      </section>

      <footer className="footer">
        <span>United Humans</span>
        <span className="footer-center">
          COMING SOON <b>✳</b>
        </span>
        <span>© {new Date().getFullYear()}</span>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
