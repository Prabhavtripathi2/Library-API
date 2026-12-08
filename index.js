
require("dotenv").config();
const connectDB = require("./config/db");

const express = require('express');
const app = express();

const bookRoutes = require('./Routes/Bookroutes.js');
const authRoutes = require('./auth/authRoutes.js');
const errorHandler = require('./middleware/errorHandler.js');
const seedAdmin = require('./utils/seedAdmin.js'); // seed the admin account when the server starts
app.use(express.json());

const requestLogger = (req, res, next) => {
    // console.log(`${req.method} ${req.url}`);
    next();
};

app.use(requestLogger);

app.use(bookRoutes);
app.use("/auth", authRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;


connectDB()
    .then( () => seedAdmin())
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch(error => {
        console.error("Application startup failed:", error);
        process.exit(1);
    });

