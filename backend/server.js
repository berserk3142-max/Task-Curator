require('dotenv').config();
const express = require('express');
const cors    = require('cors');

const app = express();

// Allow requests from the frontend (any localhost port in dev)
app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (mobile apps, curl, etc.)
    if (!origin) return callback(null, true);
    // In dev, allow any localhost port
    if (/^https?:\/\/localhost(:\d+)?$/.test(origin)) return callback(null, true);
    // In production, restrict to FRONTEND_URL
    if (origin === process.env.FRONTEND_URL) return callback(null, true);
    callback(new Error('Not allowed by CORS'));
  },
  credentials: true
}));

// Parse JSON request bodies
app.use(express.json());

// Mount all route groups
app.use('/api/auth',      require('./routes/auth'));
app.use('/api/projects',  require('./routes/projects'));
app.use('/api/tasks',     require('./routes/tasks'));
app.use('/api/dashboard', require('./routes/dashboard'));

// Health check
app.get('/health', (req, res) => res.send('OK'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
