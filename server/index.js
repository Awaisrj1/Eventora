const express = require('express');
const cors = require('cors')
const dotenv = require('dotenv')
const mongoose = require('mongoose')
const authRoutes = require('./routes/auth')
const eventRoutes = require('./routes/event')
const bookingRoutes = require('./routes/booking')

dotenv.config();

const app = express()
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth' , authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/bookings', bookingRoutes);

app.use((req, res, next) => {
    if (req.method === 'DELETE') {
        console.log('DELETE REQUEST RECEIVED:', req.originalUrl);
    }
    next();
});

// connect to MONGODB
mongoose.connect(process.env.MONGODB_URI)
.then(() => {
    console.log('Connect to MongoDB');
})
.catch((error) =>{
    console.error('Error Connecting to MOngoDB:', error);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT,() =>{
    console.log(`your server is running on port ${PORT}`);
});
