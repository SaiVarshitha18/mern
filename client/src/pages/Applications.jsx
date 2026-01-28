import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Applications.css';

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user) {
        navigate('/');
        return;
      }

      const response = await axios.get(
        `http://localhost:5000/api/applications/user/${user.email}`
      );
      setApplications(response.data || []);
    } catch (error) {
      console.error('Failed to fetch applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Applied': return '#667eea';
      case 'Reviewed': return '#ff9800';
      case 'Shortlisted': return '#4caf50';
      case 'Rejected': return '#f44336';
      default: return '#666';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Applied': return '📤';
      case 'Reviewed': return '👀';
      case 'Shortlisted': return '⭐';
      case 'Rejected': return '❌';
      default: return '📋';
    }
  };

  return (
    <div className="applications-container">
      <nav className="navbar">
        <div className="nav-content">
          <h2 className="nav-logo">📋 My Applications</h2>
          <button className="back-btn" onClick={() => navigate('/dashboard')}>
            ← Back to Jobs
          </button>
        </div>
      </nav>

      <div className="applications-content">
        <div className="header-section">
          <h1>Your Application Tracker</h1>
          <p>Monitor the status of all your job applications</p>
        </div>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading your applications...</p>
          </div>
        )}

        {!loading && applications.length === 0 && (
          <div className="empty-state">
            <p>📭 No applications yet</p>
            <p>Go back to find and apply for jobs!</p>
            <button className="apply-link-btn" onClick={() => navigate('/dashboard')}>
              Browse Jobs
            </button>
          </div>
        )}

        <div className="applications-grid">
          {applications.map((app, idx) => (
            <div key={app._id} className="application-card">
              <div className="app-number">Application #{idx + 1}</div>
              
              <div className="app-status" style={{ borderLeftColor: getStatusColor(app.status) }}>
                <span className="status-icon">{getStatusIcon(app.status)}</span>
                <div className="status-text">
                  <p className="status-label">Status</p>
                  <p className="status-value" style={{ color: getStatusColor(app.status) }}>
                    {app.status}
                  </p>
                </div>
              </div>

              <div className="app-details">
                <div className="detail-row">
                  <span className="detail-label">🔗 Job ID:</span>
                  <span className="detail-value">{app.jobId}</span>
                </div>

                <div className="detail-row">
                  <span className="detail-label">📧 Applied As:</span>
                  <span className="detail-value">{app.userId}</span>
                </div>

                <div className="detail-row">
                  <span className="detail-label">📅 Applied On:</span>
                  <span className="detail-value">
                    {new Date(app.appliedAt).toLocaleDateString()} at{' '}
                    {new Date(app.appliedAt).toLocaleTimeString()}
                  </span>
                </div>

                <div className="detail-row">
                  <span className="detail-label">🔄 Last Updated:</span>
                  <span className="detail-value">
                    {new Date(app.updatedAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {app.coverLetter && (
                <div className="app-cover-letter">
                  <p className="cover-letter-label">Cover Letter:</p>
                  <p className="cover-letter-text">{app.coverLetter}</p>
                </div>
              )}

              {app.resume && (
                <div className="app-resume">
                  <p className="resume-label">📄 Submitted Resume:</p>
                  <a 
                    href={`http://localhost:5000${app.resume.path}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resume-link"
                  >
                    📥 Download: {app.resume.originalName}
                  </a>
                  <p className="resume-size">Size: {(app.resume.size / 1024).toFixed(2)} KB</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {!loading && applications.length > 0 && (
          <div className="stats-section">
            <div className="stat-card">
              <div className="stat-number">{applications.length}</div>
              <div className="stat-label">Total Applications</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                {applications.filter(a => a.status === 'Shortlisted').length}
              </div>
              <div className="stat-label">Shortlisted</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                {applications.filter(a => a.status === 'Reviewed').length}
              </div>
              <div className="stat-label">Under Review</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Applications;
