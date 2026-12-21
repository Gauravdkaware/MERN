const express = require("express");
const { generateQR, getAllQR, scanQR } = require("../controllers/qrController");

const router = express.Router();

router.post("/generate", generateQR);
router.get("/", getAllQR);
router.post("/scan", scanQR);

module.exports = router;
