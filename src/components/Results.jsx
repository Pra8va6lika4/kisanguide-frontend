import React from 'react';

export default function Results({ data }) {
  const { identifiedCrop, idealWeather, recommendedPesticides = [], recommendedNutrients = [], careTips = [] } = data || {};
  return (
    <div className="card">
      <h2>Advisory Results</h2>
      <div className="results-grid">
        <div className="result-block">
          <h3>Identified Crop</h3>
          <p>{identifiedCrop}</p>
        </div>
        <div className="result-block">
          <h3>Ideal Weather</h3>
          <p>{idealWeather}</p>
        </div>
        <div className="result-block">
          <h3>Recommended Pesticides</h3>
          <ul>
            {recommendedPesticides.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
        </div>
        <div className="result-block">
          <h3>Recommended Nutrients</h3>
          <ul>
            {recommendedNutrients.map((n, i) => <li key={i}>{n}</li>)}
          </ul>
        </div>
        <div className="result-block">
          <h3>Crop Care Tips</h3>
          <ul>
            {careTips.map((t, i) => <li key={i}>{t}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}


