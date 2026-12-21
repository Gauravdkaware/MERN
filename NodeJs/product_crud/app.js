const express = require("express");
require("dotenv").config();

const categoryRouter = require("./routes/categoryRoute");
const productRoute = require("./routes/productRoute");

const app = express();
const port = process.env.PORT || 7010;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("CRUD Operations");
});

app.use("/api/v1/categories", categoryRouter);
app.use("/api/v1/products", productRoute);

app.listen(port, () => {
  console.log(`Server Running on Localhost:${port}`);
});
