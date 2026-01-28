const express = require('express');
const router = express.Router();

// In-memory storage for applications (in production, use database)
let applications = [];

// Apply for a job
router.post('/', (req, res) => {
  const { jobId, userId, coverLetter } = req.body;

  if (!jobId || !userId) {
    return res.status(400).json({ message: 'Job ID and User ID are required' });
  }

  if (!req.file) {
    return res.status(400).json({ message: 'Resume file is required' });
  }

  const application = {
    _id: Math.random().toString(36).substr(2, 9),
    jobId,
    userId,
    coverLetter,
    resume: {
      filename: req.file.filename,
      originalName: req.file.originalname,
      path: `/uploads/${req.file.filename}`,
      size: req.file.size
    },
    status: 'Applied',
    appliedAt: new Date(),
    updatedAt: new Date()
  };

  applications.push(application);
  res.status(201).json({ message: 'Application submitted successfully', application });
});

// Get user's applications
router.get('/user/:userId', (req, res) => {
  const { userId } = req.params;
  const userApplications = applications.filter(app => app.userId === userId);
  res.json(userApplications);
});

// Update application status (for admin)
router.put('/:id', (req, res) => {
  const { status } = req.body;
  const application = applications.find(app => app._id === req.params.id);

  if (!application) {
    return res.status(404).json({ message: 'Application not found' });
  }

  application.status = status;
  application.updatedAt = new Date();
  res.json({ message: 'Application updated', application });
});

module.exports = router;
