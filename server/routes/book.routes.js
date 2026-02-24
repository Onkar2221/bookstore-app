const express = require("express");
const { handleBookStoreController, getBookStoreController } = require("../controller/book.controller");

const router = express.Router();

router.post("/addBook", handleBookStoreController);
router.get("/bookList", getBookStoreController);

module.exports = router;
