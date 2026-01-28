
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [appliedJobs, setAppliedJobs] = useState({});
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [applyingJobId, setApplyingJobId] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [resume, setResume] = useState(null);
  const [resumeFileName, setResumeFileName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async (search = '') => {
    setLoading(true);
    try {
      const query = search ? `?search=${search}` : '';
      const response = await axios.get(`http://localhost:5000/api/jobs${query}`);
      setJobs(response.data || []);
      setError('');
    } catch (err) {
      setError('Failed to load jobs. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (value) => {
    setSearchTerm(value);
    fetchJobs(value);
  };

  const handleApplyClick = (jobId) => {
    setApplyingJobId(jobId);
    setShowApplyModal(true);
  };

  const handleSubmitApplication = async () => {
    if (!coverLetter.trim()) {
      alert('Please write a cover letter');
      return;
    }

    if (!resume) {
      alert('Please upload your resume');
      return;
    }

    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const formData = new FormData();
      formData.append('jobId', applyingJobId);
      formData.append('userId', user.email);
      formData.append('coverLetter', coverLetter);
      formData.append('resume', resume);

      await axios.post('http://localhost:5000/api/applications', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      setAppliedJobs(prev => ({
        ...prev,
        [applyingJobId]: true
      }));
      
      setShowApplyModal(false);
      setCoverLetter('');
      setResume(null);
      setResumeFileName('');
      alert('Application submitted successfully! 🎉');
    } catch (error) {
      alert('Failed to submit application');
      console.error(error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleViewApplications = () => {
    navigate('/applications');
  };

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="nav-content">
          <h2 className="nav-logo">🚀 AI Job Portal</h2>
          <div className="nav-actions">
            <button className="apps-btn" onClick={handleViewApplications}>
              📋 My Applications
            </button>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="header-section">
          <h1>AI-Recommended Jobs</h1>
          <p>Discover opportunities tailored just for you based on your profile</p>
        </div>

        <div className="search-section">
          <input
            type="text"
            placeholder="🔍 Search jobs by title, company, or skill..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="search-input"
          />
        </div>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading AI recommendations...</p>
          </div>
        )}

        {error && (
          <div className="error-banner">
            <span>⚠️ {error}</span>
            <button onClick={() => fetchJobs(searchTerm)}>Retry</button>
          </div>
        )}

        {!loading && jobs.length === 0 && !error && (
          <div className="empty-state">
            <p>No jobs found matching your search</p>
          </div>
        )}

        <div className="jobs-container">
          {jobs.map(job => (
            <div key={job._id} className={`job-card ${appliedJobs[job._id] ? 'applied' : ''}`}>
              <div className="job-header">
                <div className="job-title-section">
                  <h3 className="job-title">{job.title}</h3>
                  <p className="job-company">{job.company}</p>
                </div>
                <span className="match-badge">🤖 {job.match}% Match</span>
              </div>

              <div className="job-details">
                {job.location && (
                  <span className="job-detail">
                    <span className="icon">📍</span> {job.location}
                  </span>
                )}
                {job.salary && (
                  <span className="job-detail">
                    <span className="icon">💰</span> {job.salary}
                  </span>
                )}
                {job.jobType && (
                  <span className="job-detail">
                    <span className="icon">🕐</span> {job.jobType}
                  </span>
                )}
              </div>

              {job.description && (
                <p className="job-description">{job.description}</p>
              )}

              {job.skills && job.skills.length > 0 && (
                <div className="skills-section">
                  <p className="skills-label">Required Skills:</p>
                  <div className="skills-list">
                    {job.skills.map((skill, idx) => (
                      <span key={idx} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              )}

              <div className="card-actions">
                <button 
                  className={`apply-btn ${appliedJobs[job._id] ? 'applied-btn' : ''}`}
                  onClick={() => handleApplyClick(job._id)}
                  disabled={appliedJobs[job._id]}
                >
                  {appliedJobs[job._id] ? '✅ Applied' : 'Apply Now'}
                </button>
                <button 
                  className="save-btn"
                  onClick={() => setSelectedJob(selectedJob === job._id ? null : job._id)}
                >
                  {selectedJob === job._id ? '❤️ Saved' : '🤍 Save'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showApplyModal && (
        <div className="modal-overlay" onClick={() => setShowApplyModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Submit Your Application</h2>
              <button className="close-btn" onClick={() => setShowApplyModal(false)}>✕</button>
            </div>
            
            <div className="modal-body">
              <label htmlFor="cover-letter">Cover Letter:</label>
              <textarea
                id="cover-letter"
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                placeholder="Write a compelling cover letter..."
                rows="5"
              />

              <div className="resume-section">
                <label htmlFor="resume-upload">📎 Upload Resume (PDF/DOC/DOCX):</label>
                <div className="file-input-wrapper">
                  <input
                    id="resume-upload"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => {
                      if (e.target.files[0]) {
                        setResume(e.target.files[0]);
                        setResumeFileName(e.target.files[0].name);
                      }
                    }}
                    className="file-input"
                  />
                  <label htmlFor="resume-upload" className="file-label">
                    <span className="file-icon">📤</span>
                    <span className="file-text">
                      {resumeFileName ? `✓ ${resumeFileName}` : 'Click to browse or drag & drop'}
                    </span>
                  </label>
                </div>
                <p className="file-hint">Max file size: 5MB</p>
              </div>
            </div>

            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setShowApplyModal(false)}>Cancel</button>
              <button className="submit-btn" onClick={handleSubmitApplication}>Submit Application</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
