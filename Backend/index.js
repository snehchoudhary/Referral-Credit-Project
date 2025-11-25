require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');


const authRoutes = require('./routes/auth');
const referralRoutes = require('./routes/referral');
const purchaseRoutes = require('./routes/purchase');

const app = express();
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173'
}));
app.use(express.json());

const PORT = process.env.PORT || 5000;


mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB Connected'))
.catch(err => console.error('MongoDB error', err));


app.use('/api/auth', authRoutes);
app.use('/api/referral', referralRoutes);
app.use('/api/purchase', purchaseRoutes);


app.get('/', (req, res) => {
    res.send('Backend is running');
});

// Global error handling middleware
app.use((err, req, res, next) => {
    console.error('Global error handler:', err.stack || err);
    res.status(500).json({ message: 'Server error' });
});

app.listen (PORT, () => console.log(`Server running on port ${PORT}`));
