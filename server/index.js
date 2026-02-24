const express = require("express");
const databaseConnection = require("./database");
const bookRouter = require("./routes/book.routes");
const cors = require("cors");

databaseConnection();

const app = express();


// ✅ CORS FIRST
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
}));

// ✅ THEN json parser
app.use(express.json());

app.use("/book", bookRouter);


app.get("/", (req, res, next) => {
  res.send("Hello world");
});

app.listen(5000);
