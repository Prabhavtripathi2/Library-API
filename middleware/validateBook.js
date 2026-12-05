const validateBook = (req,res,next) => {
   const { title, author, price} = req.body;
   if (!title || !author || typeof price !== "number" || price <= 0) {
        return res.status(400).json({
            message: "Invalid book details. Title, author and a positive numeric price are required."
        });
    }
    next();
}
module.exports = validateBook;