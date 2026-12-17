const express = require("express");
require("dotenv").config();

const app = express();
const port = process.env.PORT;

app.use(express.json());
app.use(express.static("public"));
app.get("/", (req, res) => {
  console.log("Static Website");
});

app.listen(port, () => {
  console.log(`Server Running on Localhost:${port}`);
});
