import React, { useState } from 'react';
import axios from 'axios';
import './Calculator.css';

const Calculator = () => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const calculateBMI = async () => {
    // Reset states
    setError('');
    setSuccess('');
    setBmi(null);
    setCategory('');

    // Validation
    if (!height || !weight) {
      setError('Please enter both height and weight');
      return;
    }

    const heightNum = parseFloat(height);
    const weightNum = parseFloat(weight);

    if (isNaN(heightNum) || isNaN(weightNum)) {
      setError('Please enter valid numbers');
      return;
    }

    if (heightNum <= 0 || weightNum <= 0) {
      setError('Height and weight must be positive numbers');
      return;
    }

    if (heightNum < 3 || heightNum > 10) {
      setError('Height must be between 3 and 10 feet');
      return;
    }

    if (weightNum < 20 || weightNum > 500) {
      setError('Weight must be between 20 and 500 kg');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('http://localhost:8500/api/bmicalculator/test', {
        height: heightNum,
        weight: weightNum
      });

      setBmi(response.data.bmi);
      setCategory(response.data.category);
      setSuccess('BMI calculated successfully!');
      setHeight('');
      setWeight('');

    } catch (error) {
      console.error('BMI calculation error:', error);
      if (error.response?.data?.error) {
        setError(error.response.data.error);
      } else {
        setError('Failed to calculate BMI. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const getBMICategoryColor = (category) => {
    switch (category) {
      case 'Underweight': return '#3498db';
      case 'Normal weight': return '#27ae60';
      case 'Overweight': return '#f39c12';
      case 'Obese': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  return (
    <div className="calculator-container">
      <div className="calculator-card">
        <h1 className="calculator-title">BMI Calculator</h1>
        <p className="calculator-subtitle">Calculate your Body Mass Index</p>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <div className="input-group">
          <label htmlFor="height">Height (feet)</label>
          <input
            id="height"
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="Enter height in feet (e.g., 5.8)"
            step="0.1"
            min="3"
            max="10"
          />
        </div>

        <div className="input-group">
          <label htmlFor="weight">Weight (kg)</label>
          <input
            id="weight"
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Enter weight in kg (e.g., 70)"
            step="0.1"
            min="20"
            max="500"
          />
        </div>

        <button
          className="calculate-btn"
          onClick={calculateBMI}
          disabled={loading}
        >
          {loading ? 'Calculating...' : 'Calculate BMI'}
        </button>

        {bmi && (
          <div className="result-container">
            <div className="bmi-result">
              <h3>Your BMI: <span style={{ color: getBMICategoryColor(category) }}>{bmi}</span></h3>
              <p className="category" style={{ color: getBMICategoryColor(category) }}>
                Category: {category}
              </p>
            </div>

            <div className="bmi-categories">
              <h4>BMI Categories:</h4>
              <ul>
                <li><span className="underweight">Underweight:</span> &lt; 18.5</li>
                <li><span className="normal">Normal weight:</span> 18.5 - 24.9</li>
                <li><span className="overweight">Overweight:</span> 25 - 29.9</li>
                <li><span className="obese">Obese:</span> ≥ 30</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Calculator;