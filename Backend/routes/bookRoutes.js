const express = require('express');
const Book = require('../models/book');
const {
    getAllBooks,
    getSingleBookById,
    addNewBook,
    updateBook,
    deleteBook } = require('../controllers/bookController');

// express router
const router = express.Router()


// all routes related to books only
router.get('/get', getAllBooks);
router.get('/get/:id', getSingleBookById);
router.post('/add', addNewBook);
router.put('/update/:id', updateBook);
router.delete('/delete/:id', deleteBook);

module.exports = router;