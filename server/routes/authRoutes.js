const express = require('express');
const router = express.Router();

// Simple login endpoint - in production, use proper authentication with JWT
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Basic validation
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  // Simple authentication (in production, verify against database with hashed passwords)
  // For demo purposes, accept any email/password combination
  if (email && password.length >= 6) {
    const token = 'demo-token-' + Math.random().toString(36).substr(2, 9);
    return res.json({
      token,
      user: {
        email,
        name: email.split('@')[0]
      }
    });
  }

  res.status(401).json({ message: 'Invalid email or password' });
});

router.post('/signup', (req, res) => {
  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  // For demo purposes, just create a token
  const token = 'demo-token-' + Math.random().toString(36).substr(2, 9);
  res.json({
    token,
    user: {
      email,
      name
    }
  });
});

module.exports = router;
