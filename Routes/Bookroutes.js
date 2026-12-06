const express = require("express");
const router = express.Router(); // creates a separate router instance.
const books = require("../data/books"); // imports the books data from the data/books.js file.
const validateBook = require("../middleware/validateBook"); // imports the validateBook middleware from the middleware/validateBook.js file.

// router.get('/', (req,res) => {
//     res.send('Welcome to library management API');
// });

// app.get('/books', (req,res) => {  // this is filtering books based on query parameters.
//     const { author, title, available} = req.query;
//     let filteredBooks = books;
//     if(author){
//         filteredBooks = filteredBooks.filter((book) => book.author.toLowerCase().includes(author.toLowerCase()));
//     }
//     if(title){
//         filteredBooks = filteredBooks.filter((book) => book.title.toLowerCase().includes(title.toLowerCase()));
//     }
//     if(available !== undefined){
//         filteredBooks = filteredBooks.filter((book) => book.available === (available === 'true'));
//     }
//     res.status(200).send(filteredBooks);

// });
router.get('/books', (req,res) => {  // this is filtering + pagination books based on query parameters.
    const { author, title, available} = req.query;
    let filteredBooks = books;
    if(author){
        filteredBooks = filteredBooks.filter((book) => book.author.toLowerCase().includes(author.toLowerCase()));
    }
    if(title){
        filteredBooks = filteredBooks.filter((book) => book.title.toLowerCase().includes(title.toLowerCase()));
    }
    if(available !== undefined){
        filteredBooks = filteredBooks.filter((book) => book.available === (available === 'true'));
    }
    // Sorting the filtered books by title,author,price in ascending order
    const sortBy = req.query.sortBy ;
    const orderBy = req.query.orderBy || 'asc';
    
    const allowedFields = ['title', 'author', 'price'];
    let filteredBooksc = [...filteredBooks];
    
    if(sortBy && allowedFields.includes(sortBy)){
        filteredBooksc.sort((a,b) =>{
            let comparison = 0;
            if(typeof a[sortBy] === "string" ){
            comparison = a[sortBy].localeCompare(b[sortBy]);
            } else{
                comparison = a[sortBy] - b[sortBy];
            }
            return orderBy === 'asc' ? comparison : -comparison;
        });
    }

    const page = Number(req.query.page) || 1;
    const limit= Number(req.query.limit) || 10;

    const startIndex = (page-1)*limit;
    const paginatedBooks = filteredBooksc.slice(startIndex, startIndex + limit);

    res.status(200).json({
        totalBooks: filteredBooks.length,
    currentPage: page,
    totalPages: Math.ceil(filteredBooks.length / limit),
    books: paginatedBooks
    });

});
router.get('/books/:id', (req,res) => {
   const id = Number(req.params.id);
   const book = books.find(b => b.id === id);
   console.log(book);
   if(book){
     res.send(book);
   }else{
     res.status(404).send({message: "Book not found"});
   }
  
});

router.post('/books', validateBook, (req,res) =>{
    const { title,author,price,available } = req.body;
    // if(!title || !author || typeof price !== 'number'|| price<=0){
    //     return res.status(400).send({message: "Title, author and price are required"});
    // } // moved to middleware/validateBook.js.
    const newBook = {
        id: books.length + 1,
        title,
        author,
        price,
        available:true
    };
    books.push(newBook);
    res.send({message: "Book added successfully",
        book: newBook
    });

});

router.put('/books/:id', (req,res) => {
    const id  = Number(req.params.id);
    const index = books.findIndex(b => b.id === id);
    if(index === -1){
       return res.status(404).send({message: "Book not found"});
    }
    const { title,author,price,available} = req.body;

    if(typeof  title !=="string" || !title.trim() || typeof author !== "string" || !author.trim() || typeof price !== "number" || price <=0 || typeof available !=="boolean"){
        return res.status(400).send({message: "Invalid data, please provide all valid book details"});
    }
    const updatedBook = {
        id:id,
        title: title,
        author: author,
        price: price,
        available: available
    };
    books[index] = updatedBook;
    res.status(200).send({message: "Book updated susccessfully",
        book: updatedBook
    });
});

router.patch('/books/:id', (req,res) =>{
      const id = Number(req.params.id);

    const index = books.findIndex((b) => b.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Book not found"
        });
    }
    const { title, author, price, available } = req.body;
    
    if(Object.keys(req.body).length === 0){
        return res.status(400).json({ message: "Please provide at least one field to update"});
    }

      if (title !== undefined && (typeof title !== "string" || !title.trim())) {
        return res.status(400).json({ message: "Invalid title" });
    }
     if (author !== undefined && (typeof author !== "string" || !author.trim())) {
        return res.status(400).json({ message: "Invalid author" });
    }
      if (price !== undefined && (typeof price !== "number" || price <= 0)) {
        return res.status(400).json({ message: "Invalid price" });
    }
     if (available !== undefined && typeof available !== "boolean") {
        return res.status(400).json({ message: "Invalid availability" });
    }

    const updatedBook = {
        ...books[index],
        ...(title !== undefined && { title}),
        ...(author !== undefined && { author}),
        ...(price !== undefined && { price}),
        ...(available !== undefined && { available})
    };

    books[index] = updatedBook;
    res.status(200).json({
        message: "Book updated successfully",
        book: updatedBook
    });

});

router.delete('/books/:id', (req,res) => {
    const id = Number(req.params.id);
    const index = books.findIndex(b => b.id === id);
      if (index === -1) {
        return res.status(404).json({
            message: "Book not found"
        });
    }
    const deletedBook =  books.splice(index,1);
    res.status(200).json({
        message: "Book deleted successfully",
        book: deletedBook[0]  // splice() returns an array of deleted elements, so we access the first elements.
    });
})

module.exports = router;  // makes the router available to other files