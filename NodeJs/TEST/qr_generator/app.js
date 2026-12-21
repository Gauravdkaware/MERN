const express = require("express");
const app = express();

app.use(express.json());
app.use("/uploads", express.static("uploads"));

const qrRoutes = require("./routes/qrRoute");
app.use("/api/v1/qr", qrRoutes);

require("dotenv").config();
const port = process.env.PORT || 7010;

app.listen(port, () => {
  console.log(`Server Running on Localhost:${port}`);
});
