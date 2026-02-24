const { Book } = require("../model/book.model");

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

module.exports = { handleBookStoreController, getBookStoreController };
