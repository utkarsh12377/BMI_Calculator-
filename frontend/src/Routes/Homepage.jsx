import React from 'react';
import { Link } from 'react-router-dom';
import './Homepage.css';

const Homepage = () => {
  return (
    <div className="homepage">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Track Your Health with
            <span className="highlight"> BMI Calculator</span>
          </h1>
          <p className="hero-subtitle">
            Calculate your Body Mass Index, track your progress, and maintain a healthy lifestyle
            with our easy-to-use BMI calculator and history tracking.
          </p>
          <div className="hero-buttons">
            <Link to="/calculator" className="cta-button primary">
              Calculate BMI
            </Link>
            <Link to="/signup" className="cta-button secondary">
              Get Started
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="calculator-preview">
            <div className="preview-screen">
              <div className="bmi-display">24.5</div>
              <div className="category-display">Normal weight</div>
            </div>
            <div className="preview-inputs">
              <div className="input-placeholder height"></div>
              <div className="input-placeholder weight"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Our BMI Calculator?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Accurate Calculations</h3>
              <p>Get precise BMI calculations based on your height and weight measurements.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📈</div>
              <h3>Track Progress</h3>
              <p>Monitor your BMI changes over time with detailed history and trends.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure & Private</h3>
              <p>Your health data is securely stored and accessible only to you.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Responsive Design</h3>
              <p>Use our calculator on any device - desktop, tablet, or mobile.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bmi-info-section">
        <div className="container">
          <h2 className="section-title">Understanding BMI Categories</h2>
          <div className="bmi-categories">
            <div className="category-card underweight">
              <h4>Underweight</h4>
              <p>&lt; 18.5</p>
              <span>May indicate malnutrition or other health concerns</span>
            </div>
            <div className="category-card normal">
              <h4>Normal weight</h4>
              <p>18.5 - 24.9</p>
              <span>Generally considered healthy weight range</span>
            </div>
            <div className="category-card overweight">
              <h4>Overweight</h4>
              <p>25 - 29.9</p>
              <span>May increase risk of certain health conditions</span>
            </div>
            <div className="category-card obese">
              <h4>Obese</h4>
              <p>≥ 30</p>
              <span>Higher risk of health complications</span>
            </div>
          </div>
          <div className="disclaimer">
            <p><strong>Disclaimer:</strong> BMI is a screening tool and does not diagnose health conditions.
            Consult with healthcare professionals for personalized medical advice.</p>
          </div>
        </div>
      </div>

      <div className="cta-section">
        <div className="container">
          <h2>Ready to Start Your Health Journey?</h2>
          <p>Join thousands of users who are tracking their BMI and improving their health.</p>
          <Link to="/signup" className="cta-button primary large">
            Create Free Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Homepage;