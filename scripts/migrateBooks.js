require("dotenv").config();

const connectDB = require("../config/db");
const Book = require("../models/book");
const books = require("../data/books");

const migrateBooks = async () => {
    try {
        await connectDB();

        const existingBooks = await Book.countDocuments();

        if (existingBooks > 0) {
            console.log("Books already exist. Migration skipped.");
            return;
        }

        await Book.insertMany(books);

        console.log(`${books.length} books migrated successfully!`);

    } catch (error) {
        console.error("Migration failed:", error.message);
    } finally {
        const mongoose = require("mongoose");
        await mongoose.connection.close();
    }
};

migrateBooks();