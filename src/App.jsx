import React, { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import FarmerForm from './components/FarmerForm.jsx';
import Results from './components/Results.jsx';

export default function App() {
  const [results, setResults] = useState(null);

  const db = {
    Wheat: {
      identifiedCrop: 'Wheat',
      idealWeather: '18-24°C, moderate rainfall, low humidity',
      recommendedPesticides: ['Imidacloprid', 'Chlorpyrifos'],
      recommendedNutrients: ['NPK 10-26-26', 'Urea', 'Zinc Sulphate'],
      careTips: [
        'Irrigate at crown root initiation and flowering.',
        'Use certified seeds and timely weeding.',
        'Monitor for rust; apply fungicide if needed.'
      ]
    },
    Rice: {
      identifiedCrop: 'Rice',
      idealWeather: '24-30°C, standing water, high humidity',
      recommendedPesticides: ['Buprofezin', 'Cartap'],
      recommendedNutrients: ['DAP', 'MOP', 'Zinc Sulphate'],
      careTips: [
        'Maintain 2-5 cm water level during tillering.',
        'Transplant healthy seedlings at proper spacing.',
        'Scout for BPH and stem borer.'
      ]
    },
    Maize: {
      identifiedCrop: 'Maize',
      idealWeather: '20-27°C, moderate rainfall',
      recommendedPesticides: ['Emamectin Benzoate', 'Spinosad'],
      recommendedNutrients: ['NPK 20-20-0', 'Urea', 'Boron'],
      careTips: [
        'Ensure good drainage and sunlight.',
        'Fertilize at V4-V6 and pre-tassel stages.',
        'Watch for fall armyworm.'
      ]
    },
    Cotton: {
      identifiedCrop: 'Cotton',
      idealWeather: '21-30°C, low humidity at boll formation',
      recommendedPesticides: ['Thiamethoxam', 'Lambda-cyhalothrin'],
      recommendedNutrients: ['NPK 12-32-16', 'Potash', 'Magnesium'],
      careTips: [
        'Avoid waterlogging; irrigate at flowering and boll setting.',
        'Monitor for bollworms and whiteflies.',
        'Timely topping for better branching.'
      ]
    },
    Tomato: {
      identifiedCrop: 'Tomato',
      idealWeather: '20-25°C, moderate humidity',
      recommendedPesticides: ['Acetamiprid', 'Abamectin'],
      recommendedNutrients: ['NPK 19-19-19', 'Calcium Nitrate'],
      careTips: [
        'Stake plants and prune lower leaves.',
        'Mulch to retain moisture.',
        'Protect against fruit borer and early blight.'
      ]
    },
    Soybean: {
      identifiedCrop: 'Soybean',
      idealWeather: '20-30°C, well-distributed rainfall',
      recommendedPesticides: ['Lambda-cyhalothrin', 'Deltamethrin'],
      recommendedNutrients: ['NPK 16-20-0', 'Sulphur'],
      careTips: [
        'Inoculate seeds with Rhizobium.',
        'Avoid waterlogging; ensure proper drainage.',
        'Scout for stem fly and aphids.'
      ]
    },
    Groundnut: {
      identifiedCrop: 'Groundnut',
      idealWeather: '25-30°C, light-textured soil',
      recommendedPesticides: ['Chlorpyrifos', 'Monocrotophos'],
      recommendedNutrients: ['Gypsum (Calcium Sulphate)', 'Boron'],
      careTips: [
        'Apply gypsum at pegging.',
        'Maintain weed-free field up to 45 DAS.',
        'Irrigate lightly during flowering.'
      ]
    },
    Sugarcane: {
      identifiedCrop: 'Sugarcane',
      idealWeather: '20-32°C, high sunlight, ample water',
      recommendedPesticides: ['Chlorantraniliprole', 'Triazophos'],
      recommendedNutrients: ['NPK 19-19-19', 'Micronutrients'],
      careTips: [
        'Use healthy setts; maintain proper spacing.',
        'Earthing-up and trash mulching improve yield.',
        'Monitor for early shoot borer.'
      ]
    },
    Potato: {
      identifiedCrop: 'Potato',
      idealWeather: '15-20°C, cool climate',
      recommendedPesticides: ['Mancozeb (fungicide)', 'Metalaxyl'],
      recommendedNutrients: ['NPK 12-32-16', 'Potash'],
      careTips: [
        'Plant certified seed tubers; practice earthing up.',
        'Irrigate lightly but frequently.',
        'Protect against late blight.'
      ]
    }
  };

  const cropOptions = Object.keys(db);

  return (
    <div className="app">
      <Header />
      <Hero onCtaClick={() => {
        const formSection = document.getElementById('farmer-form-section');
        if (formSection) formSection.scrollIntoView({ behavior: 'smooth' });
      }} />
      <main>
        <section id="farmer-form-section" className="section">
          <FarmerForm cropOptions={cropOptions} onSubmit={(formData) => {
            const preferredCrop = formData.selectedCrop || (formData.detectedCrop && db[formData.detectedCrop] ? formData.detectedCrop : 'Wheat');
            const mock = db[preferredCrop];
            setResults(mock);
            const resultsSection = document.getElementById('results-section');
            if (resultsSection) resultsSection.scrollIntoView({ behavior: 'smooth' });
          }} />
        </section>
        {results && (
          <section id="results-section" className="section">
            <Results data={results} />
          </section>
        )}
      </main>
    </div>
  );
}


