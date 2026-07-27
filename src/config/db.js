const mongoose = require("mongoose");

const connectDB = async () => {
    console.log("URL:", process.env.MONGO_URL);

    await mongoose.connect(process.env.MONGO_URL, {
        serverSelectionTimeoutMS: 10000
    });

    console.log("✅ MongoDB conectado");
};

module.exports = connectDB;