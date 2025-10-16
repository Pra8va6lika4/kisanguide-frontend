import React from 'react';

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="logo">Crop Advisory</div>
        <nav className="nav">
          <a href="#" className="nav-link">Home</a>
          <a href="#farmer-form-section" className="nav-link">Submit Your Crop</a>
          <a href="#results-section" className="nav-link">Advisory</a>
        </nav>
      </div>
    </header>
  );
}


