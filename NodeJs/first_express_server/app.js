const express = require("express");
require("dotenv").config();

const colors = require("colors");

const app = express();
const port = process.env.PORT;

app.get("/", (req, res) => {
  res.status(200).send("First server running successfully");
});

app.get("/about", (req, res) => {
  res.status(200).send("About Us Page");
});

app.get("/contact", (req, res) => {
  res.status(200).send("Contact Us Page");
});

app.listen(port, () => {
  console.log(`Server Running on Localhost:${port}`.bgBlue);
});
