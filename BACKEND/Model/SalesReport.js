const mongoose = require("mongoose");

const fertilizerSchema = new mongoose.Schema({
  name: String,
  pricePerPacket: Number,
  packetCount: Number
});

const salesReportSchema = new mongoose.Schema({
  cropName: { type: String, required: true },

  fertilizers: [fertilizerSchema],

  labor: {
    dailyWage: Number,
    numberOfWorkers: Number,
    numberOfDays: Number,
  },

  additionalExpenses: Number,
  billFile: String, // filename only

  income: {
    pricePerKg: Number,
    totalHarvestKg: Number,
    remainingHarvestKg: Number
  },

  totalFertilizerCost: Number,
  totalLaborCost: Number,
  totalExpenses: Number,
  totalIncome: Number,
  netIncome: Number,

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("SalesReport", salesReportSchema);
