const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const userRoute = require('./routes/userRoute');
const cors = require("cors");

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// connect DB
connectDB()

// middleware
app.use(express.json());

// cors
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3000"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));


// routes
app.use('/api/v1/users', userRoute);

app.listen(PORT, ()=> {
    console.log(`Server running at https://localhost:${PORT}`);
})