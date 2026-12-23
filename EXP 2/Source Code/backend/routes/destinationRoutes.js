
const express = require("express");
const router = express.Router();

const Destination = require("../models/Destination");

// 1. Get all destinations
router.get("/", async (req, res) => {
  try {
    const destinations = await Destination.find();

    res.status(200).json({
      success: true,
      data: destinations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// 2. Search destination by name
router.get("/search", async (req, res) => {
  try {
    const search = req.query.name;

    if (!search) {
      return res.status(400).json({
        success: false,
        message: "Please enter a destination name"
      });
    }

    const destinations = await Destination.find({
      name: { $regex: search, $options: "i" }
    });

    res.status(200).json({
      success: true,
      data: destinations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// 3. Add a new destination
router.post("/", async (req, res) => {
  try {
    const {
      name,
      location,
      description,
      image,
      estimatedBudget,
      category
    } = req.body;

    const newDestination = new Destination({
      name,
      location,
      description,
      image,
      estimatedBudget,
      category
    });

    const savedDestination = await newDestination.save();

    res.status(201).json({
      success: true,
      message: "Destination added successfully",
      data: savedDestination
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// 4. Delete destination by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedDestination = await Destination.findByIdAndDelete(
      req.params.id
    );

    if (!deletedDestination) {
      return res.status(404).json({
        success: false,
        message: "Destination not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Destination deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// Export router
module.exports = router;
