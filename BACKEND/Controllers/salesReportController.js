const SalesReport = require("../Model/SalesReport");

// Create new sales report
exports.createSalesReport = async (req, res) => {
  try {
    const {
      cropName,
      fertilizers,
      labor,
      additionalExpenses,
      income,
      sellingPricePerKg,
      remainingHarvestKg
    } = req.body;

    // Calculate fertilizer cost
    let totalFertilizerCost = 0;
    fertilizers.forEach(f => {
      totalFertilizerCost += f.price * f.quantity;
    });

    // Calculate labor cost
    const totalLaborCost = labor.dailyWage * labor.workersPerDay * labor.daysWorked;

    // Total expenses
    const totalExpenses = totalFertilizerCost + totalLaborCost + parseFloat(additionalExpenses);

    // Total income from crops
    const totalCropIncome = parseFloat(income) + (parseFloat(remainingHarvestKg) * parseFloat(sellingPricePerKg));

    // Net income
    const netIncome = totalCropIncome - totalExpenses;

    // Create report document
    const report = new SalesReport({
      cropName,
      fertilizers,
      labor,
      additionalExpenses,
      totalFertilizerCost,
      totalLaborCost,
      totalExpenses,
      income,
      sellingPricePerKg,
      remainingHarvestKg,
      totalCropIncome,
      netIncome,
      bill: req.file ? req.file.filename : null
    });

    await report.save();
    res.status(201).json({ message: "Sales report created", report });

  } catch (error) {
    console.error("Error creating report:", error);
    res.status(500).json({ message: "Failed to create report", error: error.message });
  }
};

// Get all reports
exports.getAllReports = async (req, res) => {
  try {
    const reports = await SalesReport.find();
    res.status(200).json(reports);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch reports", error: error.message });
  }
};

// Get report by ID
exports.getReportById = async (req, res) => {
  try {
    const report = await SalesReport.findById(req.params.id);
    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }
    res.status(200).json(report);
  } catch (error) {
    res.status(500).json({ message: "Error fetching report", error: error.message });
  }
};

// Delete report
exports.deleteReport = async (req, res) => {
  try {
    const deleted = await SalesReport.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Report not found" });
    }
    res.status(200).json({ message: "Report deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete report", error: error.message });
  }
};
