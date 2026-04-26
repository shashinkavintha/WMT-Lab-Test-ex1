const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
    console.error("❌ ERROR: MONGO_URI is missing in .env file!");
} else {
    mongoose.connect(MONGO_URI)
        .then(() => console.log("✅ MongoDB Connected Successfully"))
        .catch(err => console.log("❌ MongoDB Connection Failed:", err));
}

app.get('/', (req, res) => {
    res.send("Backend is running...");
});

app.post('/register', (req, res) => {
    console.log("Form Data Received:", req.body);
    res.json({ success: true, message: "Registration successful! Data received at backend." });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
