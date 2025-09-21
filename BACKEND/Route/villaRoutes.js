const express = require("express");
const multer = require("multer");
const {
  createVilla,
  getVillas,
  getVillaById,
  updateVilla,
  deleteVilla,
  getVillaImage,
} = require("../Controllers/villaController");

const router = express.Router();

// Multer config (save temporarily → we read buffer into DB)
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/temp"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// CRUD routes
router.post("/", upload.single("image"), createVilla);
router.get("/", getVillas);
router.get("/:id", getVillaById);
router.put("/:id", upload.single("image"), updateVilla);
router.delete("/:id", deleteVilla);

// Serve image
router.get("/:id/image", getVillaImage);

module.exports = router;
