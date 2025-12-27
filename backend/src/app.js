// const express = require('express');
// const cors = require('cors');
// const authRoutes = require('./routes/auth.routes');
// const projectRoutes = require('./routes/project.routes');
// const errorHandler = require('./middleware/errorHandler');

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Static files (for serving uploaded videos)
// app.use('/uploads', express.static('uploads'));

// // Health check
// app.get('/health', (req, res) => {
//   res.json({ status: 'ok', message: 'Clueso API is running' });
// });

// Routes
// app.use('/auth', authRoutes);
// app.use('/projects', projectRoutes);

// // 404 handler
// app.use((req, res) => {
//   res.status(404).json({ error: 'Route not found' });
// });

// // Error handler (must be last)
// app.use(errorHandler);

// module.exports = app;

const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth.routes');
const projectRoutes = require('./routes/project.routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// CORS - MUST BE FIRST
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use('/uploads', express.static('uploads'));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Clueso API is running' });
});

// Routes
app.use('/auth', authRoutes);
app.use('/projects', projectRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler (must be last)
app.use(errorHandler);

module.exports = app;