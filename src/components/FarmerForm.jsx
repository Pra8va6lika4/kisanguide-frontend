import React, { useState } from 'react';

export default function FarmerForm({ onSubmit, cropOptions = [] }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [acres, setAcres] = useState('');
  const [image, setImage] = useState(null);
  const [detectedCrop, setDetectedCrop] = useState('');
  const [selectedCrop, setSelectedCrop] = useState('');
  const [errors, setErrors] = useState({});

  function guessCropFromFilename(filename) {
    if (!filename) return '';
    const lower = filename.toLowerCase();
    const pairs = [
      ['wheat', 'Wheat'],
      ['rice', 'Rice'],
      ['paddy', 'Rice'],
      ['maize', 'Maize'],
      ['corn', 'Maize'],
      ['cotton', 'Cotton'],
      ['tomato', 'Tomato']
    ];
    for (const [key, value] of pairs) {
      if (lower.includes(key)) return value;
    }
    return '';
  }

  function validate() {
    const e = {};
    if (!name.trim()) e.name = 'Name is required';
    if (!/^\d{10}$/.test(phone)) e.phone = 'Enter a valid 10-digit phone number';
    const acresNum = Number(acres);
    if (!acres || Number.isNaN(acresNum) || acresNum <= 0) e.acres = 'Enter acres as a positive number';
    if (!image) e.image = 'Please upload a crop image';
    if (!detectedCrop && !selectedCrop) e.crop = 'Select a crop or ensure filename contains crop name';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    const payload = { name: name.trim(), phone, acres: Number(acres), image, detectedCrop, selectedCrop };
    onSubmit?.(payload);
  }

  return (
    <div className="card">
      <h2>Farmer Details</h2>
      <p className="subtitle">Fill all fields to get your crop advisory</p>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input id="name" value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" required />
            {errors.name && <small className="error">{errors.name}</small>}
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input id="phone" inputMode="numeric" value={phone} onChange={e => setPhone(e.target.value.replace(/[^\d]/g, ''))} placeholder="10-digit phone" maxLength={10} required />
            {errors.phone && <small className="error">{errors.phone}</small>}
          </div>
          <div className="form-group">
            <label htmlFor="acres">Number of Acres</label>
            <input id="acres" inputMode="decimal" value={acres} onChange={e => setAcres(e.target.value)} placeholder="e.g. 2.5" required />
            {errors.acres && <small className="error">{errors.acres}</small>}
          </div>
          <div className="form-group">
            <label htmlFor="image">Crop Image</label>
            <input id="image" type="file" accept="image/*" onChange={e => {
              const file = e.target.files?.[0] || null;
              setImage(file);
              const guess = guessCropFromFilename(file?.name || '');
              setDetectedCrop(guess);
              if (guess && cropOptions.includes(guess)) setSelectedCrop(guess);
            }} required />
            {errors.image && <small className="error">{errors.image}</small>}
          </div>
          <div className="form-group">
            <label htmlFor="cropSelect">Select Crop (fallback)</label>
            <select id="cropSelect" value={selectedCrop} onChange={e => setSelectedCrop(e.target.value)}>
              <option value="">-- Choose crop --</option>
              {cropOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            {detectedCrop && <small className="subtitle">Auto-detected: {detectedCrop}</small>}
            {errors.crop && <small className="error">{errors.crop}</small>}
          </div>
        </div>
        <button className="btn primary" type="submit">Get Advisory</button>
      </form>
    </div>
  );
}


