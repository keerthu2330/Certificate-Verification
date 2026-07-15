const express = require('express');
const path = require('path');
const cors = require('cors');
const mongoose = require('./config/db');
const certificateRoutes = require('./routes/certificate');

const app = express();
app.use(cors());
app.use(express.json());

// API routes
app.use('/api/certificates', certificateRoutes);

// Serve frontend static files
app.use(express.static(path.join(__dirname, '..', 'frontend')));
app.get('/', (req, res) => {
	res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
