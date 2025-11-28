const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.CONNECTION_STRING, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log(`MongoDB connected: ${conn.connection.host} ${conn.connection.name}`);
    }
    catch (error) {
        console.error("Error connecting to database: ", error);
        process.exit(1);
    }
}

module.exports = connectDB;