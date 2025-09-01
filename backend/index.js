require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./db');
const profileRoutes = require('./routes/profile');

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use('/', profileRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});