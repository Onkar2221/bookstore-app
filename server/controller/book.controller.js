const { Book } = require("../model/book.model");

// Insert Data
const handleBookStoreController = async (req, res) => {
  try {
    const body = req.body;

    if (
      !body.BookName ||
      !body.BookTitle ||
      !body.Author ||
      !body.SellingPrice ||
      !body.PublishDate
    ) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    const bookAdd = await Book.create(body);

    return res.status(201).json({
      message: "Book Added Successfully",
      data: bookAdd,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Fetched Data
const getBookStoreController = async (req, res) => {
  try {
    const getBooks = await Book.find();
    console.log("Get books data is here--", getBooks);
    res.status(200).json({
      success: true,
      message: "Books fetched successfully",
      data: getBooks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch books",
      error: error.message,
    });
  }
};

// Delete Data

const handleDeleteOperation = async (req, res) => {
  try {
    const body = req.body;

    const deleteBook = await Book.deleteOne({ _id: body.Id });
    console.log("delete book", deleteBook);

    res.status(200).json({
      success: true,
      message: "Books Deleted successfully",
      data: deleteBook,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to Delete books",
      error: error.message,
    });
  }
};

// Updata Data is
const handleUpdateOperation = async (req, res) => {
  try {
    const body = req.body;

    const updateBook = await Book.updateOne({ _id: body._id }, { $set: body });
    // $set will update only the provided fields
    // new:true==  return the updated document
    console.log("Update book", updateBook);

    if (!updateBook) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Books Update successfully",
      data: updateBook,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to Update books",
      error: error.message,
    });
  }
};

module.exports = {
  handleBookStoreController,
  getBookStoreController,
  handleDeleteOperation,
  handleUpdateOperation,
};
