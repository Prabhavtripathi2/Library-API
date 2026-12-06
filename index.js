require("dotenv").config();  // this line loads the environment variables from the .env file into process.env
const express = require('express');
const app = express();
const bookRoutes = require('./Routes/Bookroutes.js')
const errorHandler = require('./middleware/errorHandler.js');

app.use(express.json());
const requestLogger = (req,res,next) => {
    console.log(`${req.method} ${req.url}`);
    next();
}
app.use(requestLogger);
app.use(bookRoutes);
app.use(errorHandler);  // this is a global error handler middleware, it will catch any errors that occur in the routes and send a response to the client.

const PORT = process.env.PORT || 3000;  // this line gets the PORT from the environment variables, if not found it will use 3000 as default.

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


// let books = [
//     // {
//     //     id: 1,
//     //     title: "The Alchemist",
//     //     author: "Paulo Coelho",
//     //     price: 299,
//     //     available: true
//     // },
//     // {
//     //     id: 2,
//     //     title: "Atomic Habits",
//     //     author: "James Clear",
//     //     price: 450,
//     //     available: true
//     // },
//     // {
//     //     id: 3,
//     //     title: "Rich Dad Poor Dad",
//     //     author: "Robert Kiyosaki",
//     //     price: 350,
//     //     available: true
//     // },
//     // {
//     //     id: 4,
//     //     title: "Mitrokhen Archive",
//     //     author: "Robert Kiyosaki",
//     //     price: 450,
//     //     available: true
//     // },

//     {"id":1,"title":"The Alchemist","author":"Paulo Coelho","genre":"Fiction","publishedYear":1988,"available":true},
//   {"id":2,"title":"Atomic Habits","author":"James Clear","genre":"Self-Help","publishedYear":2018,"available":true},
//   {"id":3,"title":"Rich Dad Poor Dad","author":"Robert Kiyosaki","genre":"Finance","publishedYear":1997,"available":false},
//   {"id":4,"title":"The Great Gatsby","author":"F. Scott Fitzgerald","genre":"Classic","publishedYear":1925,"available":true},
//   {"id":5,"title":"1984","author":"George Orwell","genre":"Dystopian","publishedYear":1949,"available":true},
//   {"id":6,"title":"The Psychology of Money","author":"Morgan Housel","genre":"Finance","publishedYear":2020,"available":true},
//   {"id":7,"title":"Ikigai","author":"Hector Garcia","genre":"Self-Help","publishedYear":2016,"available":false},
//   {"id":8,"title":"Harry Potter and the Philosopher's Stone","author":"J.K. Rowling","genre":"Fantasy","publishedYear":1997,"available":true},
//   {"id":9,"title":"The Hobbit","author":"J.R.R. Tolkien","genre":"Fantasy","publishedYear":1937,"available":true},
//   {"id":10,"title":"To Kill a Mockingbird","author":"Harper Lee","genre":"Classic","publishedYear":1960,"available":false},
//   {"id":11,"title":"Deep Work","author":"Cal Newport","genre":"Productivity","publishedYear":2016,"available":true},
//   {"id":12,"title":"Think and Grow Rich","author":"Napoleon Hill","genre":"Finance","publishedYear":1937,"available":true},
//   {"id":13,"title":"The Power of Now","author":"Eckhart Tolle","genre":"Spirituality","publishedYear":1997,"available":false},
//   {"id":14,"title":"The Silent Patient","author":"Alex Michaelides","genre":"Thriller","publishedYear":2019,"available":true},
//   {"id":15,"title":"Sapiens","author":"Yuval Noah Harari","genre":"History","publishedYear":2011,"available":true},
//   {"id":16,"title":"Wings of Fire","author":"A.P.J. Abdul Kalam","genre":"Biography","publishedYear":1999,"available":true},
//   {"id":17,"title":"The Lean Startup","author":"Eric Ries","genre":"Business","publishedYear":2011,"available":false},
//   {"id":18,"title":"The Subtle Art of Not Giving a F*ck","author":"Mark Manson","genre":"Self-Help","publishedYear":2016,"available":true},
//   {"id":19,"title":"Dune","author":"Frank Herbert","genre":"Science Fiction","publishedYear":1965,"available":true},
//   {"id":20,"title":"The Book Thief","author":"Markus Zusak","genre":"Historical Fiction","publishedYear":2005,"available":false},
//   {"id":21,"title":"The Da Vinci Code","author":"Dan Brown","genre":"Mystery","publishedYear":2003,"available":true},
//   {"id":22,"title":"Start With Why","author":"Simon Sinek","genre":"Business","publishedYear":2009,"available":true},
//   {"id":23,"title":"The Fault in Our Stars","author":"John Green","genre":"Romance","publishedYear":2012,"available":false},
//   {"id":24,"title":"The Midnight Library","author":"Matt Haig","genre":"Fantasy","publishedYear":2020,"available":true},
//   {"id":25,"title":"A Brief History of Time","author":"Stephen Hawking","genre":"Science","publishedYear":1988,"available":true},
//   {"id":26,"title":"The Intelligent Investor","author":"Benjamin Graham","genre":"Finance","publishedYear":1949,"available":false},
//   {"id":27,"title":"Man's Search for Meaning","author":"Viktor Frankl","genre":"Psychology","publishedYear":1946,"available":true},
//   {"id":28,"title":"The 5 AM Club","author":"Robin Sharma","genre":"Self-Help","publishedYear":2018,"available":true},
//   {"id":29,"title":"The Kite Runner","author":"Khaled Hosseini","genre":"Fiction","publishedYear":2003,"available":false},
//   {"id":30,"title":"Clean Code","author":"Robert C. Martin","genre":"Technology","publishedYear":2008,"available":true},
//   {"id":31,"title":"The Pragmatic Programmer","author":"David Thomas","genre":"Technology","publishedYear":1999,"available":true},
//   {"id":32,"title":"Introduction to Algorithms","author":"Thomas H. Cormen","genre":"Technology","publishedYear":1990,"available":false},
//   {"id":33,"title":"Java: The Complete Reference","author":"Herbert Schildt","genre":"Technology","publishedYear":1997,"available":true},
//   {"id":34,"title":"Design Patterns","author":"Erich Gamma","genre":"Technology","publishedYear":1994,"available":true},
//   {"id":35,"title":"The C Programming Language","author":"Brian Kernighan","genre":"Technology","publishedYear":1978,"available":false},
//   {"id":36,"title":"Eloquent JavaScript","author":"Marijn Haverbeke","genre":"Technology","publishedYear":2011,"available":true},
//   {"id":37,"title":"You Don't Know JS","author":"Kyle Simpson","genre":"Technology","publishedYear":2014,"available":true},
//   {"id":38,"title":"Cracking the Coding Interview","author":"Gayle McDowell","genre":"Technology","publishedYear":2008,"available":false},
//   {"id":39,"title":"The Art of Computer Programming","author":"Donald Knuth","genre":"Technology","publishedYear":1968,"available":true},
//   {"id":40,"title":"Head First Design Patterns","author":"Eric Freeman","genre":"Technology","publishedYear":2004,"available":true},
//   {"id":41,"title":"The Lord of the Rings","author":"J.R.R. Tolkien","genre":"Fantasy","publishedYear":1954,"available":false},
//   {"id":42,"title":"Pride and Prejudice","author":"Jane Austen","genre":"Romance","publishedYear":1813,"available":true},
//   {"id":43,"title":"Jane Eyre","author":"Charlotte Bronte","genre":"Classic","publishedYear":1847,"available":true},
//   {"id":44,"title":"Little Women","author":"Louisa May Alcott","genre":"Classic","publishedYear":1868,"available":false},
//   {"id":45,"title":"Moby Dick","author":"Herman Melville","genre":"Adventure","publishedYear":1851,"available":true},
//   {"id":46,"title":"The Catcher in the Rye","author":"J.D. Salinger","genre":"Classic","publishedYear":1951,"available":true},
//   {"id":47,"title":"Animal Farm","author":"George Orwell","genre":"Political Fiction","publishedYear":1945,"available":false},
//   {"id":48,"title":"Brave New World","author":"Aldous Huxley","genre":"Dystopian","publishedYear":1932,"available":true},
//   {"id":49,"title":"Fahrenheit 451","author":"Ray Bradbury","genre":"Science Fiction","publishedYear":1953,"available":true},
//   {"id":50,"title":"The Stranger","author":"Albert Camus","genre":"Philosophy","publishedYear":1942,"available":false},
//   {"id":51,"title":"The Monk Who Sold His Ferrari","author":"Robin Sharma","genre":"Self-Help","publishedYear":1997,"available":true},
//   {"id":52,"title":"Can't Hurt Me","author":"David Goggins","genre":"Biography","publishedYear":2018,"available":true},
//   {"id":53,"title":"The 7 Habits of Highly Effective People","author":"Stephen Covey","genre":"Self-Help","publishedYear":1989,"available":false},
//   {"id":54,"title":"Outliers","author":"Malcolm Gladwell","genre":"Psychology","publishedYear":2008,"available":true},
//   {"id":55,"title":"Grit","author":"Angela Duckworth","genre":"Psychology","publishedYear":2016,"available":true},
//   {"id":56,"title":"Thinking Fast and Slow","author":"Daniel Kahneman","genre":"Psychology","publishedYear":2011,"available":false},
//   {"id":57,"title":"The 48 Laws of Power","author":"Robert Greene","genre":"Psychology","publishedYear":1998,"available":true},
//   {"id":58,"title":"Zero to One","author":"Peter Thiel","genre":"Business","publishedYear":2014,"available":true},
//   {"id":59,"title":"Good to Great","author":"Jim Collins","genre":"Business","publishedYear":2001,"available":false},
//   {"id":60,"title":"The Hard Thing About Hard Things","author":"Ben Horowitz","genre":"Business","publishedYear":2014,"available":true},
//   {"id":61,"title":"The Hunger Games","author":"Suzanne Collins","genre":"Dystopian","publishedYear":2008,"available":true},
//   {"id":62,"title":"Divergent","author":"Veronica Roth","genre":"Science Fiction","publishedYear":2011,"available":false},
//   {"id":63,"title":"The Maze Runner","author":"James Dashner","genre":"Science Fiction","publishedYear":2009,"available":true},
//   {"id":64,"title":"Percy Jackson and the Lightning Thief","author":"Rick Riordan","genre":"Fantasy","publishedYear":2005,"available":true},
//   {"id":65,"title":"A Game of Thrones","author":"George R.R. Martin","genre":"Fantasy","publishedYear":1996,"available":false},
//   {"id":66,"title":"The Shining","author":"Stephen King","genre":"Horror","publishedYear":1977,"available":true},
//   {"id":67,"title":"It","author":"Stephen King","genre":"Horror","publishedYear":1986,"available":true},
//   {"id":68,"title":"Gone Girl","author":"Gillian Flynn","genre":"Thriller","publishedYear":2012,"available":false},
//   {"id":69,"title":"The Girl on the Train","author":"Paula Hawkins","genre":"Thriller","publishedYear":2015,"available":true},
//   {"id":70,"title":"Angels and Demons","author":"Dan Brown","genre":"Mystery","publishedYear":2000,"available":true},
//   {"id":71,"title":"The Immortals of Meluha","author":"Amish Tripathi","genre":"Fantasy","publishedYear":2010,"available":false},
//   {"id":72,"title":"The Secret of the Nagas","author":"Amish Tripathi","genre":"Fantasy","publishedYear":2011,"available":true},
//   {"id":73,"title":"The Oath of the Vayuputras","author":"Amish Tripathi","genre":"Fantasy","publishedYear":2013,"available":true},
//   {"id":74,"title":"Five Point Someone","author":"Chetan Bhagat","genre":"Fiction","publishedYear":2004,"available":false},
//   {"id":75,"title":"The White Tiger","author":"Aravind Adiga","genre":"Fiction","publishedYear":2008,"available":true},
//   {"id":76,"title":"Train to Pakistan","author":"Khushwant Singh","genre":"Historical Fiction","publishedYear":1956,"available":true},
//   {"id":77,"title":"The Guide","author":"R.K. Narayan","genre":"Classic","publishedYear":1958,"available":false},
//   {"id":78,"title":"Malgudi Days","author":"R.K. Narayan","genre":"Short Stories","publishedYear":1943,"available":true},
//   {"id":79,"title":"God of Small Things","author":"Arundhati Roy","genre":"Fiction","publishedYear":1997,"available":true},
//   {"id":80,"title":"Midnight's Children","author":"Salman Rushdie","genre":"Historical Fiction","publishedYear":1981,"available":false},
//   {"id":81,"title":"The Discovery of India","author":"Jawaharlal Nehru","genre":"History","publishedYear":1946,"available":true},
//   {"id":82,"title":"India After Gandhi","author":"Ramachandra Guha","genre":"History","publishedYear":2007,"available":true},
//   {"id":83,"title":"The Story of My Experiments with Truth","author":"Mahatma Gandhi","genre":"Biography","publishedYear":1927,"available":false},
//   {"id":84,"title":"Steve Jobs","author":"Walter Isaacson","genre":"Biography","publishedYear":2011,"available":true},
//   {"id":85,"title":"Elon Musk","author":"Walter Isaacson","genre":"Biography","publishedYear":2023,"available":true},
//   {"id":86,"title":"The Everything Store","author":"Brad Stone","genre":"Business","publishedYear":2013,"available":false},
//   {"id":87,"title":"Hooked","author":"Nir Eyal","genre":"Business","publishedYear":2014,"available":true},
//   {"id":88,"title":"Rework","author":"Jason Fried","genre":"Business","publishedYear":2010,"available":true},
//   {"id":89,"title":"The 4-Hour Workweek","author":"Timothy Ferriss","genre":"Productivity","publishedYear":2007,"available":false},
//   {"id":90,"title":"Make Time","author":"Jake Knapp","genre":"Productivity","publishedYear":2018,"available":true},
//   {"id":91,"title":"Essentialism","author":"Greg McKeown","genre":"Productivity","publishedYear":2014,"available":true},
//   {"id":92,"title":"The One Thing","author":"Gary Keller","genre":"Productivity","publishedYear":2013,"available":false},
//   {"id":93,"title":"The Code Book","author":"Simon Singh","genre":"Science","publishedYear":1999,"available":true},
//   {"id":94,"title":"Cosmos","author":"Carl Sagan","genre":"Science","publishedYear":1980,"available":true},
//   {"id":95,"title":"The Selfish Gene","author":"Richard Dawkins","genre":"Science","publishedYear":1976,"available":false},
//   {"id":96,"title":"Brief Answers to the Big Questions","author":"Stephen Hawking","genre":"Science","publishedYear":2018,"available":true},
//   {"id":97,"title":"The Art of War","author":"Sun Tzu","genre":"Philosophy","publishedYear":500,"available":true},
//   {"id":98,"title":"Meditations","author":"Marcus Aurelius","genre":"Philosophy","publishedYear":180,"available":false},
//   {"id":99,"title":"Republic","author":"Plato","genre":"Philosophy","publishedYear":375,"available":true},
//   {"id":100,"title":"Beyond Good and Evil","author":"Friedrich Nietzsche","genre":"Philosophy","publishedYear":1886,"available":true}
// ];

// app.get('/', (req,res) => {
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
// app.get('/books', (req,res) => {  // this is filtering + pagination books based on query parameters.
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
//     // Sorting the filtered books by title,author,price in ascending order
//     const sortBy = req.query.sortBy ;
//     const orderBy = req.query.orderBy || 'asc';
    
//     const allowedFields = ['title', 'author', 'price'];
//     let filteredBooksc = [...filteredBooks];
    
//     if(sortBy && allowedFields.includes(sortBy)){
//         filteredBooksc.sort((a,b) =>{
//             let comparison = 0;
//             if(typeof a[sortBy] === "string" ){
//             comparison = a[sortBy].localeCompare(b[sortBy]);
//             } else{
//                 comparison = a[sortBy] - b[sortBy];
//             }
//             return orderBy === 'asc' ? comparison : -comparison;
//         });
//     }

//     const page = Number(req.query.page) || 1;
//     const limit= Number(req.query.limit) || 10;

//     const startIndex = (page-1)*limit;
//     const paginatedBooks = filteredBooksc.slice(startIndex, startIndex + limit);

//     res.status(200).json({
//         totalBooks: filteredBooks.length,
//     currentPage: page,
//     totalPages: Math.ceil(filteredBooks.length / limit),
//     books: paginatedBooks
//     });

// });
// app.get('/books/:id', (req,res) => {
//    const id = Number(req.params.id);
//    const book = books.find(b => b.id === id);
//    console.log(book);
//    if(book){
//      res.send(book);
//    }else{
//      res.status(404).send({message: "Book not found"});
//    }
  
// });

// app.post('/books', (req,res) =>{
//     const { title,author,price,available } = req.body;
//     if(!title || !author || typeof price !== 'number'|| price<=0){
//         return res.status(400).send({message: "Title, author and price are required"});
//     }
//     const newBook = {
//         id: books.length + 1,
//         title,
//         author,
//         price,
//         available:true
//     };
//     books.push(newBook);
//     res.send({message: "Book added successfully",
//         book: newBook
//     });

// });

// app.put('/books/:id', (req,res) => {
//     const id  = Number(req.params.id);
//     const index = books.findIndex(b => b.id === id);
//     if(index === -1){
//        return res.status(404).send({message: "Book not found"});
//     }
//     const { title,author,price,available} = req.body;

//     if(typeof  title !=="string" || !title.trim() || typeof author !== "string" || !author.trim() || typeof price !== "number" || price <=0 || typeof available !=="boolean"){
//         return res.status(400).send({message: "Invalid data, please provide all valid book details"});
//     }
//     const updatedBook = {
//         id:id,
//         title: title,
//         author: author,
//         price: price,
//         available: available
//     };
//     books[index] = updatedBook;
//     res.status(200).send({message: "Book updated susccessfully",
//         book: updatedBook
//     });
// });

// app.patch('/books/:id', (req,res) =>{
//       const id = Number(req.params.id);

//     const index = books.findIndex((b) => b.id === id);

//     if (index === -1) {
//         return res.status(404).json({
//             message: "Book not found"
//         });
//     }
//     const { title, author, price, available } = req.body;
    
//     if(Object.keys(req.body).length === 0){
//         return res.status(400).json({ message: "Please provide at least one field to update"});
//     }

//       if (title !== undefined && (typeof title !== "string" || !title.trim())) {
//         return res.status(400).json({ message: "Invalid title" });
//     }
//      if (author !== undefined && (typeof author !== "string" || !author.trim())) {
//         return res.status(400).json({ message: "Invalid author" });
//     }
//       if (price !== undefined && (typeof price !== "number" || price <= 0)) {
//         return res.status(400).json({ message: "Invalid price" });
//     }
//      if (available !== undefined && typeof available !== "boolean") {
//         return res.status(400).json({ message: "Invalid availability" });
//     }

//     const updatedBook = {
//         ...books[index],
//         ...(title !== undefined && { title}),
//         ...(author !== undefined && { author}),
//         ...(price !== undefined && { price}),
//         ...(available !== undefined && { available})
//     };

//     books[index] = updatedBook;
//     res.status(200).json({
//         message: "Book updated successfully",
//         book: updatedBook
//     });

// });

// app.delete('/books/:id', (req,res) => {
//     const id = Number(req.params.id);
//     const index = books.findIndex(b => b.id === id);
//       if (index === -1) {
//         return res.status(404).json({
//             message: "Book not found"
//         });
//     }
//     const deletedBook =  books.splice(index,1);
//     res.status(200).json({
//         message: "Book deleted successfully",
//         book: deletedBook[0]  // splice() returns an array of deleted elements, so we access the first elements.
//     });
// })
