const fs = require("fs");
const Villa = require("../Model/Villa");

// ➕ Add Villa
const createVilla = async (req, res) => {
  try {
    const { name, location, price, description, amenities } = req.body;

    const villa = new Villa({
      name,
      location,
      price,
      description,
      amenities: amenities ? amenities.split(",") : [],
      image: req.file
        ? {
            data: fs.readFileSync(req.file.path),
            contentType: req.file.mimetype,
          }
        : null,
    });

    const savedVilla = await villa.save();
    res.status(201).json(savedVilla);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📜 Get All Villas
const getVillas = async (req, res) => {
  try {
    const villas = await Villa.find();
    res.json(villas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📜 Get Villa by ID
const getVillaById = async (req, res) => {
  try {
    const villa = await Villa.findById(req.params.id);
    if (!villa) return res.status(404).json({ message: "Villa not found" });
    res.json(villa);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📝 Update Villa
const updateVilla = async (req, res) => {
  try {
    const { name, location, price, description, amenities } = req.body;

    const updateData = {
      name,
      location,
      price,
      description,
      amenities: amenities ? amenities.split(",") : [],
    };

    if (req.file) {
      updateData.image = {
        data: fs.readFileSync(req.file.path),
        contentType: req.file.mimetype,
      };
    }

    const updatedVilla = await Villa.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updatedVilla)
      return res.status(404).json({ message: "Villa not found" });
    res.json(updatedVilla);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ❌ Delete Villa
const deleteVilla = async (req, res) => {
  try {
    const deletedVilla = await Villa.findByIdAndDelete(req.params.id);
    if (!deletedVilla)
      return res.status(404).json({ message: "Villa not found" });
    res.json({ message: "Villa deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📤 Serve Image
const getVillaImage = async (req, res) => {
  try {
    const villa = await Villa.findById(req.params.id);
    if (!villa || !villa.image || !villa.image.data) {
      return res.status(404).json({ message: "Image not found" });
    }
    res.set("Content-Type", villa.image.contentType);
    res.send(villa.image.data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createVilla,
  getVillas,
  getVillaById,
  updateVilla,
  deleteVilla,
  getVillaImage,
};
