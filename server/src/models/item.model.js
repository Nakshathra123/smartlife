const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
     title: { type: String, required: true, trim: true, maxlength: 100 },
    category: {
      type: String,
      required: true,
      enum: ["document", "warranty", "insurance", "subscription", "vehicle service", "bill payment", "exam fee", "relative visit", "meet friends", "function", "other"],
    },
    expiryDate: { type: Date, required: true },
        notes: { type: String, trim: true, maxlength: 500 },
        remindedWeek: { type: Boolean, default: false },
    remindedDue: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Item", itemSchema);