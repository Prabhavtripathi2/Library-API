const express = require("express");
const router = express.Router(); // creates a separate router instance.
const Book = require("../models/book"); // imports the books data from the models/books.js file.
const validateBook = require("../middleware/validateBook"); // imports the validateBook middleware from the middleware/validateBook.js file.
const authMiddleware = require("../middleware/authmiddleware"); // imports the authMiddleware from the middleware/authmiddleware.js file.   
const authorizeRole = require("../middleware/authorizeRole"); // imports the authorizeRole middleware from the middleware/authorizeRole.js file.    



router.get('/books', authMiddleware, async (req, res) => {  // this is filtering + pagination books based on query parameters.
    try {

        const { author, title, available } = req.query;

        const filter = {};  // create an empty filter object to store the filtering criteria.
        if (author) {
            filter.author = { $regex: author, $options: "i" };
        }
        if (title) {
            filter.title = { $regex: title, $options: "i" };
        }
        if (available !== undefined) {
            filter.available = available === "true";
        }

        // Sorting the filtered books by title,author,price in ascending order
        const sortBy = req.query.sortBy;
        const orderBy = req.query.orderBy || 'asc';

        const allowedFields = ['title', 'author', 'price'];
        const sort = {};

        if (sortBy && allowedFields.includes(sortBy)) {
            sort[sortBy] = orderBy === "asc" ? 1 : -1;
        }
        // Apply filtering and pagination to the books data
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        
        const totalBooks = await Book.countDocuments(filter);

        const paginatedBooks = await Book.find(filter)
            .sort(sort)
            .skip((page - 1) * limit)
            .limit(limit);

        res.status(200).json({
            totalBooks,
            currentPage: page,
            totalPages: Math.ceil(totalBooks / limit),
            books: paginatedBooks
        });
    } catch (error) {
        next(error); // Pass the error to the error handling middleware
    }

});

router.get("/books/:id", async (req, res, next) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json(book);

    } catch (error) {
        next(error);
    }
});

router.post("/books", validateBook, async (req, res, next) => {
    try {
        const { title, author, genre, publishedYear, price, available } = req.body;

        const newBook = await Book.create({
            title,
            author,
            genre,
            publishedYear,
            price,
            available
        });

        res.status(201).json({
            message: "Book added successfully",
            book: newBook
        });

    } catch (error) {
        next(error);
    }
});


router.put("/books/:id", authMiddleware, authorizeRole("admin"), validateBook,  async (req, res, next) => {
    try {
        const { title, author, genre, publishedYear, price, available } = req.body;

        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            {
                title,
                author,
                genre,
                publishedYear,
                price,
                available
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedBook) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book updated successfully",
            book: updatedBook
        });

    } catch (error) {
        next(error);
    }
});



router.patch("/books/:id", authMiddleware, authorizeRole("admin"), async (req, res, next) => {
    try {
        const { title, author, genre, publishedYear, price, available } = req.body;

        if (Object.keys(req.body).length === 0) {
            return res.status(400).json({
                message: "Please provide at least one field to update"
            });
        }

        if (title !== undefined && (typeof title !== "string" || !title.trim())) {
            return res.status(400).json({ message: "Invalid title" });
        }

        if (author !== undefined && (typeof author !== "string" || !author.trim())) {
            return res.status(400).json({ message: "Invalid author" });
        }

        if (genre !== undefined && (typeof genre !== "string" || !genre.trim())) {
            return res.status(400).json({ message: "Invalid genre" });
        }

        if (publishedYear !== undefined && (typeof publishedYear !== "number" || publishedYear <= 0)) {
            return res.status(400).json({ message: "Invalid published year" });
        }

        if (price !== undefined && (typeof price !== "number" || price <= 0)) {
            return res.status(400).json({ message: "Invalid price" });
        }

        if (available !== undefined && typeof available !== "boolean") {
            return res.status(400).json({ message: "Invalid availability" });
        }

        const updateData = {};

        if (title !== undefined) updateData.title = title;
        if (author !== undefined) updateData.author = author;
        if (genre !== undefined) updateData.genre = genre;
        if (publishedYear !== undefined) updateData.publishedYear = publishedYear;
        if (price !== undefined) updateData.price = price;
        if (available !== undefined) updateData.available = available;

        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!updatedBook) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.status(200).json({
            message: "Book updated successfully",
            book: updatedBook
        });

    } catch (error) {
        next(error);
    }
});



router.delete("/books/:id", authMiddleware, authorizeRole("admin"), async (req, res, next) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(req.params.id);

        if (!deletedBook) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book deleted successfully",
            book: deletedBook
        });

    } catch (error) {
        next(error);
    }
});


module.exports = router;  // makes the router available to other files