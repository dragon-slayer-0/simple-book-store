const { request, response } = require("express")
const { successResp, failedResp } = require("../helper/responses");
const { Book } = require("../model/book_model");

class BookController {

    constructor() {}

    // Get all books
    async getAll(req = request, res = response) {
        try {
            const books = await Book.findAll();

            return res.json(successResp(books, "Fetch all books success!"));
        } catch (error) {
            console.error("Error when fetching books: ", error)
            return res.status(500).json(failedResp(null, "Error when fetching books"));
        }
    }

    // Get a book by id
    async getById(req = request, res = response) {

        const bookId = req.params.id;

        try {
            const book = await Book.findByPk(bookId);
            if (!book) {
                return res.status(404).json(failedResp(null, "Book with given id not found!"));
            }

            return res.json(successResp(book.dataValues, "Fetch book with given id success!"));
        } catch (error) {
            console.error("Error when fetching book with given id: ", error)
            return res.status(500).json(failedResp(null, "Error when fetching book with given id"));
        }
    }

    // Create a new book
    async create(req = request, res = response) {

        const title = req.body.title;
        const description = req.body.description;
        const author = req.body.author;
        const isbn = req.body.isbn;
        const publisher = req.body.publisher;

        try {

            const newBook = Book.build({
                title,
                description,
                author,
                isbn,
                publisher,
                createdAt: Date.now(),
                createdBy: null,
                updatedAt: Date.now(),
                updatedBy: null,
            });
            await newBook.save();

            return res.status(201).json(successResp(newBook, "Successfully register new book!"));
        } catch (error) {
            console.error("Error when creating new book: ", error)
            return res.status(500).json(failedResp(null, "Error when creating new book"));
        }
    }

    // Update a book by id
    async update(req = request, res = response) {

        const bookId = req.params.id;
        
        const title = req.body.title;
        const description = req.body.description;
        const author = req.body.author;
        const isbn = req.body.isbn;
        const publisher = req.body.publisher;

        try {
            const book = await Book.findByPk(bookId);
            if (!book) {
                return res.status(404).json(failedResp(null, "Book with given id not found!"));
            }

            if (!title) title = book.dataValues.title;
            if (!description) description = book.dataValues.description;
            if (!author) author = book.dataValues.author;
            if (!isbn) isbn = book.dataValues.isbn;
            if (!publisher) publisher = book.dataValues.publisher;
            
            await book.update({
                title,
                description,
                author,
                isbn,
                publisher,
                updatedAt: Date.now(),
            });

            return res.json(successResp(book.dataValues, "Delete book with given id success!"));
        } catch (error) {
            return res.status(500).json({ success: false, message: "Server error", error: error.message });
        }
    }

    // Remove a book by id
    async remove(req = request, res = response) {

        const bookId = req.params.id;

        try {
            const book = await Book.findByPk(bookId);
            if (!book) {
                return res.status(404).json(failedResp(null, "Book with given id not found!"));
            }

            await book.destroy();

            return res.json(successResp(book.dataValues, "Delete book with given id success!"));
        } catch (error) {
            console.error("Error when deleting book with given id: ", error)
            return res.status(500).json(failedResp(null, "Error when deleting book with given id"));
        }
    }
}

module.exports = {
    BookController
}
