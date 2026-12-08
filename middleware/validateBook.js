
const validateBook = (req, res, next) => {
    const { title, author, genre, publishedYear, price } = req.body;

    if (
        typeof title !== "string" || !title.trim() ||
        typeof author !== "string" || !author.trim() ||
        typeof genre !== "string" || !genre.trim() ||
        typeof publishedYear !== "number" ||
        publishedYear <= 0 ||
        typeof price !== "number" ||
        price <= 0
    ) {
        return res.status(400).json({
            message: "Invalid book details. Title, author, genre, positive publishedYear and positive numeric price are required."
        });
    }

    next();
};

module.exports = validateBook;
