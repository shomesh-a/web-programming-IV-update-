
const mongoose = require("mongoose");

const destinationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    location: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    image: {
      type: String,
      default: ""
    },

    estimatedBudget: {
      type: Number,
      required: true
    },

    category: {
      type: String,
      default: "Nature"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Destination",
  destinationSchema
);
