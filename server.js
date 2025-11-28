const express = require('express');
const dotenv = require('dotenv').config();
const connectDB = require('./config/dbConnection');

connectDB();
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json()); // Middleware to parse JSON request bodies
app.use("/api/contact", require("./routes/ContactRoutes"));
app.use('/api/user', require('./routes/userRoute'));
app.use(require("./middleware/ErrorHandler").errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});