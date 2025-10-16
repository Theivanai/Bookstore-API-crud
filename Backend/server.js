const express = require('express');
const connectToDB = require('./db'); // your connectToDB function
const bookRoutes = require('./routes/bookRoutes');

const app = express();

// Middleware
app.use(express.json()); // parses JSON body

// Routes
app.use('/api/books', bookRoutes);

// Connect to DB
connectToDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
