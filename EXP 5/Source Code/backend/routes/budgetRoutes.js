
const express = require("express");
const router = express.Router();

const Budget = require("../models/Budget");

// Get all budget suggestions
router.get("/", async (req, res) => {
  try {
    const budgets = await Budget.find();

    res.status(200).json({
      success: true,
      data: budgets
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Add budget suggestion
router.post("/", async (req, res) => {
  try {
    const {
      destination,
      hotelCost,
      foodCost,
      transportCost,
      tips
    } = req.body;

    const totalBudget =
      Number(hotelCost) +
      Number(foodCost) +
      Number(transportCost);

    const newBudget = new Budget({
      destination,
      hotelCost,
      foodCost,
      transportCost,
      totalBudget,
      tips
    });

    const savedBudget = await newBudget.save();

    res.status(201).json({
      success: true,
      message: "Budget suggestion added successfully",
      data: savedBudget
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
