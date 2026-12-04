const express = require('express');
const app = express();
app.use(express.json());
const port = 3000;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});


let books = [
    {
        id: 1,
        title: "The Alchemist",
        author: "Paulo Coelho",
        price: 299,
        available: true
    },
    {
        id: 2,
        title: "Atomic Habits",
        author: "James Clear",
        price: 450,
        available: true
    },
    {
        id: 3,
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        price: 350,
        available: false
    }
];

app.get('/', (req,res) => {
    res.send('Welcome to library management API');
});

app.get('/books', (req,res) => {
    res.send(books);
});
app.get('/books/:id', (req,res) => {
   const id = Number(req.params.id);
   const book = books.find(b => b.id === id);
   console.log(book);
   if(book){
     res.send(book);
   }else{
     res.status(404).send({message: "Book not found"});
   }
  
});

app.post('/books', (req,res) =>{
    const { title,author,price,available } = req.body;
    if(!title || !author || typeof price !== 'number'|| price<=0){
        return res.status(400).send({message: "Title, author and price are required"});
    }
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

app.put('/books/:id', (req,res) => {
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

app.patch('/books/:id', (req,res) =>{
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

app.delete('/books/:id', (req,res) => {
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
