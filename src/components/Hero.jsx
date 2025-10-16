import React from 'react';
// Using a reliable hosted image to avoid missing local assets
const heroUrl = 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1600&auto=format&fit=crop';

export default function Hero({ onCtaClick }) {
  return (
    <section className="hero" style={{ backgroundImage: `url(${heroUrl})` }}>
      <div className="overlay">
        <div className="container hero-content">
          <h1>Get Smart Crop Advice in One Click</h1>
          <p className="tagline">Upload your crop image and field details to receive instant recommendations.</p>
          <button className="btn primary" onClick={onCtaClick}>Submit Your Crop</button>
        </div>
      </div>
    </section>
  );
}


