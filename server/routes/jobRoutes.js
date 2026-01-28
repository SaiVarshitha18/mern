
const router = require('express').Router();

// Sample AI-recommended jobs with match scores
const sampleJobs = [
  {
    _id: '1',
    title: 'Senior React Developer',
    company: 'TechCorp',
    location: 'Remote',
    salary: '$120k - $150k',
    jobType: 'Full-time',
    match: 95,
    description: 'Looking for an experienced React developer to join our growing team.',
    skills: ['React', 'JavaScript', 'CSS', 'Node.js']
  },
  {
    _id: '2',
    title: 'MERN Stack Developer',
    company: 'StartupHub',
    location: 'San Francisco, CA',
    salary: '$100k - $130k',
    jobType: 'Full-time',
    match: 92,
    description: 'Build scalable web applications using MERN stack technologies.',
    skills: ['MongoDB', 'Express', 'React', 'Node.js']
  },
  {
    _id: '3',
    title: 'Full Stack Developer',
    company: 'CloudWorks',
    location: 'New York, NY',
    salary: '$110k - $140k',
    jobType: 'Full-time',
    match: 88,
    description: 'Work on both frontend and backend development projects.',
    skills: ['React', 'Node.js', 'PostgreSQL', 'Docker']
  },
  {
    _id: '4',
    title: 'JavaScript Developer',
    company: 'WebDynamics',
    location: 'Remote',
    salary: '$90k - $120k',
    jobType: 'Contract',
    match: 85,
    description: 'Develop modern web applications with JavaScript and React.',
    skills: ['JavaScript', 'React', 'HTML', 'CSS']
  },
  {
    _id: '5',
    title: 'Frontend Engineer',
    company: 'DesignStudio',
    location: 'Los Angeles, CA',
    salary: '$95k - $125k',
    jobType: 'Full-time',
    match: 80,
    description: 'Create beautiful and responsive user interfaces.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Figma']
  },
  {
    _id: '6',
    title: 'Backend Developer',
    company: 'DataSystems',
    location: 'Remote',
    salary: '$105k - $135k',
    jobType: 'Full-time',
    match: 78,
    description: 'Build robust backend systems and APIs.',
    skills: ['Node.js', 'MongoDB', 'PostgreSQL', 'AWS']
  }
];

// Get all jobs (with optional search filter)
router.get('/', (req, res) => {
  const { search } = req.query;
  
  let filteredJobs = sampleJobs;
  
  if (search) {
    const query = search.toLowerCase();
    filteredJobs = sampleJobs.filter(job =>
      job.title.toLowerCase().includes(query) ||
      job.company.toLowerCase().includes(query) ||
      job.skills.some(skill => skill.toLowerCase().includes(query))
    );
  }
  
  // Sort by match percentage (descending)
  filteredJobs.sort((a, b) => b.match - a.match);
  
  res.json(filteredJobs);
});

// Get single job
router.get('/:id', (req, res) => {
  const job = sampleJobs.find(j => j._id === req.params.id);
  if (job) {
    res.json(job);
  } else {
    res.status(404).json({ message: 'Job not found' });
  }
});

module.exports = router;
