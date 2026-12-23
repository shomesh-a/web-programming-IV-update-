
const mongoose = require("mongoose");

const budgetSchema = new mongoose.Schema(
  {
    destination: {
      type: String,
      required: true
    },
    hotelCost: {
      type: Number,
      required: true
    },
    foodCost: {
      type: Number,
      required: true
    },
    transportCost: {
      type: Number,
      required: true
    },
    totalBudget: {
      type: Number,
      required: true
    },
    tips: {
      type: String
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Budget", budgetSchema);
