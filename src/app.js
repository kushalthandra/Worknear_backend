console.log('Starting app.js...');
require('dotenv').config();
const express = require('express');
const cors = require('cors'); // 1. Import the cors package

const app = express();
const apiRouter = require('./routes/index');

// 2. Use the cors middleware to allow all cross-origin requests
// This should be placed before your router.
app.use(cors());

app.use(express.json());
app.use('/api', apiRouter);

app.get('/health', (req, res) => res.json({ status: 'OK' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));