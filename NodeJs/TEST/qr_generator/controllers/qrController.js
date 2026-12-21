const QRCode = require("qrcode");
const { Jimp } = require("jimp");
const QRCodeReader = require("qrcode-reader");
const fs = require("fs");
const path = require("path");

const uploadDir = path.join(__dirname, "../uploads");
const qrDataPath = path.join(uploadDir, "qrData.json");

// Create uploads folder if it doesn't exist
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// POST: Generate QR Code
const generateQR = async (req, res) => {
  try {
    const { text, expiry } = req.body;

    if (!text || !expiry) {
      return res.status(400).json({
        success: false,
        message: "Text and expiry are required",
      });
    }

    const fileName = `qr_${Date.now()}.png`;
    const filePath = path.join(uploadDir, fileName);

    await QRCode.toFile(filePath, text);

    // Calculate expiry time
    const expiryMap = {
      "1h": 60 * 60 * 1000,
      "24h": 24 * 60 * 60 * 1000,
      "7d": 7 * 24 * 60 * 60 * 1000,
    };

    if (!expiryMap[expiry]) {
      return res.status(400).json({
        success: false,
        message: "Invalid expiry value",
      });
    }

    const expiryTime = Date.now() + expiryMap[expiry];

    const qrDataPath = path.join(uploadDir, "qrData.json");

    const qrData = fs.existsSync(qrDataPath)
      ? JSON.parse(fs.readFileSync(qrDataPath, "utf-8"))
      : [];

    qrData.push({
      fileName,
      text,
      expiryTime,
    });

    fs.writeFileSync(qrDataPath, JSON.stringify(qrData, null, 2));

    res.status(201).json({
      success: true,
      message: "QR code generated",
      expiry: fileName,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET: Get All QR Codes
const getAllQR = (req, res) => {
  try {
    const files = fs
      .readdirSync(uploadDir)
      .filter((file) => file.endsWith(".png"));

    res.status(200).json({
      success: true,
      total: files.length,
      files,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// POST: Scan QR Code
const scanQR = async (req, res) => {
  try {
    const { fileName } = req.body;

    if (!fileName) {
      return res.status(400).json({
        success: false,
        message: "File name is required",
      });
    }

    // Prevent directory traversal
    if (path.basename(fileName) !== fileName) {
      return res.status(400).json({
        success: false,
        message: "Invalid file name",
      });
    }

    const filePath = path.join(uploadDir, fileName);
    console.log("filePath  => " + filePath);
    const qrDataPath = path.join(uploadDir, "qrData.json");
    console.log("qrDataPath  => " + qrDataPath);

    // Check whether QR image exists
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        message: "QR Code not found",
      });
    }

    // Read expiry information
    const qrData = JSON.parse(fs.readFileSync(qrDataPath, "utf-8"));

    const qr = qrData.find((item) => item.fileName === fileName);

    if (!qr) {
      return res.status(404).json({
        success: false,
        message: "QR information not found",
      });
    }

    // Check expiry
    if (Date.now() > qr.expiryTime) {
      return res.status(410).json({
        success: false,
        message: "QR Code expired",
      });
    }

    // Read QR image
    const image = await Jimp.read(filePath);

    // Decode QR image
    const qrReader = new QRCodeReader();

    qrReader.callback = (err, value) => {
      if (err || !value) {
        return res.status(400).json({
          success: false,
          message: "Unable to decode QR Code",
        });
      }

      return res.status(200).json({
        success: true,
        message: "QR Code is valid",
        decodedText: value.result,
      });
    };

    qrReader.decode(image.bitmap);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { getAllQR, generateQR, scanQR };
