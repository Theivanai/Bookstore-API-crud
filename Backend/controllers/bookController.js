const Book = require("../models/book");

const getAllBooks = async (req, res) => {
    try {
        const allbooks = await Book.find({});

        if (allbooks?.length > 0) {
            res.status(200).json({
                success: true,
                message: 'list of books fetched',
                data: allbooks
            });
        } else {
            res.status(404).json({
                success: false,
                message: 'no books found'
            })
        }
    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: 'something went wrong!'
        });
    }
};


const getSingleBookById = async (req, res) => {
    try {
        const getcurrentbookid = req.params.id;
        const bookdetailsbyid = await Book.findById(getcurrentbookid);

        if (!bookdetailsbyid) {
            return res.status(404).json({
                success: false,
                message: 'Book with current ID not found'
            })
        }
        res.status(200).json({
            success: true,
            message: "Book with ID!",
            data: bookdetailsbyid,
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: 'Something went wrong',
        });
    }
}

const addNewBook = async (req, res) => {
    try {
        const newbookformdata = req.body; // form data from client
        const newlycreatedbook = await Book.create(newbookformdata);

        if (newbookformdata) { // ✅ This check is redundant; better to check newlycreatedbook
            res.status(201).json({
                success: true,
                message: 'Book added!',
                data: newlycreatedbook,
            });
        }
    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: 'Something went wrong',
        });
    }
};


const updateBook = async (req, res) => {
    try {
        const updatedbookformdata = req.body;
        const getcurrentbookid = req.params.id;
        const updatedBook = await Book.findByIdAndUpdate(
            getcurrentbookid,
            updatedbookformdata,
            {
                new: true
            });
        if (!updatedBook) {
            res.status(404).json({
                success: false,
                message: 'Book not found with this id'
            })
        }
        res.status(200).json({
            success: true,
            message: "Book updated!",
            data: updatedBook,
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: 'Something went wrong',
        });


    }
}

const deleteBook = async (req, res) => {
    try {
        const getcurrentbookid = req.params.id;
        const deletedbook = await Book.findByIdAndDelete(getcurrentbookid);

        if (!deletedbook) {
            res.status(404).json({
                success: false,
                message: 'Book not found with this id'
            })
        }

        res.status(200).json({
            success: true,
            message: "Book deleted!",
            data: deletedbook,
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: 'Something went wrong',
        });




    }

}

module.exports = {
    getAllBooks,
    getSingleBookById,
    addNewBook,
    updateBook,
    deleteBook
};