const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required:true,
        trim:true
    },
    author: {
        type: String,
        required:true,
        trim:true
    },
     genre: {
        type: String,
        required: true,
        trim: true
    },

    publishedYear: {
        type: Number,
        required: true
    },

    available: {
        type: Boolean,
        default: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    }
});

const Book = mongoose.model("Book", bookSchema);

module.exports = Book;