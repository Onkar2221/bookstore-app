const express = require("express");
const {
  handleBookStoreController,
  getBookStoreController,
  handleDeleteOperation,
  handleUpdateOperation,
} = require("../controller/book.controller");

const router = express.Router();

router.post("/addBook", handleBookStoreController);
router.get("/bookList", getBookStoreController);
router.post("/deleteBook", handleDeleteOperation);
router.put("/updateBook", handleUpdateOperation);

module.exports = router;
