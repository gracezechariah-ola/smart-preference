import React, { useState } from 'react';
import './FilterSelector.css';
import FilteredMatches from "./FilteredMatches";


import FilteredMatchesDescription from "./FilteredMatchesDescription";


const FilterSelector = () => {
  // Available features
  const features = ["Earbuds", "Microphone", "Noise Isolating", "Noise Cancellation", "Carrying Case", "Foldable"];
  const [selected, setSelected] = useState([]);// Track selected features in state
  const [selectedFeatures, setSelectedFeatures] = useState(['string']);
  const [price, setPrice] = useState(1000);
  const [colour, setColour] = useState('any');
  const [connection, setConnection] = useState('any'); // New feature
  const [submitted, setSubmitted] = useState(false);  // Track submit action

  // Toggle feature in/out of selected array
  const handleChange = (feature) => {
    if (selected.includes(feature)) {
      // remove if already selected
      setSelected(selected.filter((f) => f !== feature));
    } else {
      // add if not selected
      setSelected([...selected, feature]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
     const selectedAsString = connection === 'any' ? 
            selected.length > 0 ? selected.join(", ") : "None"
            :
            selected.length > 0 ? selected.join(", ") + ", "+connection : connection;        

     setSelectedFeatures(selectedAsString);    
    setSubmitted(true); // Show submitted info
  };

  return (
    <div className="filter-container">
      <h2>Product Filter</h2>
      <form onSubmit={handleSubmit}>
        {/* Price Range */}
        <div className="filter-item">
          <label htmlFor="priceRange">Price: £0 - £2000</label>
          <input
            type="range"
            id="priceRange"
            min="0"
            max="2000"
            step="10"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <span className="selected-value">£{price}</span>
        </div>

        {/* Colour Selection */}
        <div className="filter-item">
          <label htmlFor="colourSelect">Colour:</label>
          <select
            id="colourSelect"
            value={colour}
            onChange={(e) => setColour(e.target.value)}
          >
            <option value="any">Any</option>
            <option value="black">Black</option>
            <option value="white">White</option>
            <option value="gold">Gold</option>
          </select>
        </div>

        <h3>Select Product Features</h3>
        {/* Connection Type */}
        <div className="filter-item">
          <label>Connection Type:</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="connection"
                value="any"
                checked={connection === 'any'}
                onChange={(e) => setConnection(e.target.value)}
              /> Any
            </label>
            <label>
              <input
                type="radio"
                name="connection"
                value="Wired"
                checked={connection === 'Wired'}
                onChange={(e) => setConnection(e.target.value)}
              /> Wired
            </label>
            <label>
              <input
                type="radio"
                name="connection"
                value="Wireless"
                checked={connection === 'Wireless'}
                onChange={(e) => setConnection(e.target.value)}
              /> Wireless
            </label>
          </div>
        </div>
        {features.map((feature) => (
          <label key={feature} style={{ display: "inline-block",  margin: "0 1rem 1rem 0" }}>
            <input
              type="checkbox"
              checked={selected.includes(feature)}
              onChange={() => handleChange(feature)}
            />
            {feature}
          </label>
        ))}
        {/* Submit Button */}
        <button type="submit" className="submit-button">Submit</button>
      </form>

      {/* Display Submitted Info and Show Result */}
      {submitted && (
        <div>
          <div className="selected-info">
            <h3>Selected Filters:</h3>
            <p>Price up to: £{price}</p>
            <p>Colour: {colour}</p>            
            <p>Other Features: {selectedFeatures}</p>             
          </div>
          <br />
          <FilteredMatches
            price={price}
            colour={colour}
            descfilter={selectedFeatures}
          />
        </div>
      )}
    </div>
  );
};



export default FilterSelector;

