import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./UserProfile.css";

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [bmiHistory, setBmiHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    fetchUserProfile();
    fetchBMIHistory();
  }, [navigate]);

  const fetchUserProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:8500/api/profile", {
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });

      setUser(response.data.user);
    } catch (error) {
      console.error("Profile fetch error:", error);
      setError("Failed to load profile");
    }
  };

  const fetchBMIHistory = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:8500/api/bmihistory", {
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });

      setBmiHistory(response.data.history || []);
    } catch (error) {
      console.error("History fetch error:", error);
      setError("Failed to load BMI history");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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

  if (loading) {
    return (
      <div className="profile-container">
        <div className="loading">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <h1>My Profile</h1>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {user && (
          <div className="user-info">
            <div className="info-item">
              <label>Name:</label>
              <span>{user.name}</span>
            </div>
            <div className="info-item">
              <label>Email:</label>
              <span>{user.email}</span>
            </div>
          </div>
        )}

        <div className="history-section">
          <h2>BMI History</h2>
          <button onClick={fetchBMIHistory} className="refresh-btn">
            Refresh History
          </button>

          {bmiHistory.length === 0 ? (
            <div className="no-history">
              <p>No BMI records found. Start calculating your BMI!</p>
            </div>
          ) : (
            <div className="history-list">
              {bmiHistory.map((record, index) => (
                <div key={index} className="history-item">
                  <div className="history-date">
                    {formatDate(record.createdAt)}
                  </div>
                  <div className="history-details">
                    <div className="detail-row">
                      <span className="label">Height:</span>
                      <span className="value">{record.height.toFixed(2)} m</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Weight:</span>
                      <span className="value">{record.weight} kg</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">BMI:</span>
                      <span
                        className="value bmi-value"
                        style={{ color: getBMICategoryColor(record.category) }}
                      >
                        {record.bmi}
                      </span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Category:</span>
                      <span
                        className="value category"
                        style={{ color: getBMICategoryColor(record.category) }}
                      >
                        {record.category}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
