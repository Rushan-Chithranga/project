// File: routes/salesReportRoutes.js
const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const SalesReport = require("../Model/SalesReport");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// Create a new sales report
router.post("/add", upload.single("bill"), async (req, res) => {
  try {
    const {
      cropName,
      fertilizerDetails,
      laborDetails,
      additionalExpenses,
      incomeReceived,
      pricePerKg,
      harvestRemaining,
    } = req.body;

    // Calculate fertilizer cost
    const fertilizers = JSON.parse(fertilizerDetails); // [{name, pricePerPacket, packets}]
    const totalFertilizerCost = fertilizers.reduce(
      (sum, f) => sum + f.pricePerPacket * f.packets,
      0
    );

    // Calculate labor cost
    const labor = JSON.parse(laborDetails); // {dailyWage, menPerDay, daysWorked}
    const totalLaborCost =
      labor.dailyWage * labor.menPerDay * labor.daysWorked;

    const totalAdditionalExpenses = parseFloat(additionalExpenses);
    const totalIncome = parseFloat(incomeReceived);
    const sellingPricePerKg = parseFloat(pricePerKg);
    const remainingHarvestKg = parseFloat(harvestRemaining);

    const totalCultivationCost =
      totalFertilizerCost + totalLaborCost + totalAdditionalExpenses;
    const totalHarvestValue = totalIncome + sellingPricePerKg * remainingHarvestKg;
    const netIncome = totalHarvestValue - totalCultivationCost;

    const report = new SalesReport({
      cropName,
      fertilizers,
      totalFertilizerCost,
      labor,
      totalLaborCost,
      additionalExpenses: totalAdditionalExpenses,
      incomeReceived: totalIncome,
      pricePerKg: sellingPricePerKg,
      harvestRemaining: remainingHarvestKg,
      totalCultivationCost,
      netIncome,
      billPath: req.file ? req.file.path : null,
    });

    await report.save();
    res.status(201).json({ message: "Sales report created", report });
  } catch (err) {
    console.error("Error creating sales report:", err);
    res.status(500).json({ message: "Failed to create report", error: err.message });
  }
});

module.exports = router;