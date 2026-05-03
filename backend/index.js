const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');
const pdfRoutes = require('./routes/pdfRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

// Middleware
// Change this block in backend/index.js
app.use(cors({
  origin: '*', // This allows ALL domains (easiest for testing)
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.use(express.json());

// Serve static PDFs
app.use('/pdfs', express.static(path.join(__dirname, 'pdfs')));

// Routes
app.use('/api', pdfRoutes);

app.get('/', (req, res) => {
  res.send('Codeforces PDF Generator API is running...');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
