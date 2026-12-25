const Item = require("../models/item.model");

const handleError = (res, err) => {
  if (err.name === "ValidationError" || err.name === "CastError") {
    return res.status(400).json({ message: "Invalid item details" });
      console.error("Item error details:", err.message);
  }
  console.error("Item error:", err.message);
  res.status(500).json({ message: "Server error" });
};

const createItem = async (req, res) => {
  try {
    const { title, category, expiryDate, notes } = req.body;
    
    const item = await Item.create({ title, category, expiryDate, notes, user: req.user.id });
    res.status(201).json({ item });
  } catch (err) {
    handleError(res, err);
  }
};

const getItems = async (req, res) => {
  try {
    const items = await Item.find({ user: req.user.id }).sort({ expiryDate: 1 });
    res.json({ items });
  } catch (err) {
    handleError(res, err);
  }
};

const updateItem = async (req, res) => {
  try {
    const { title, category, expiryDate, notes } = req.body;
    const item = await Item.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { title, category, expiryDate, notes },
      { returnDocument: "after", runValidators: true }
    );
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json({ item });
  } catch (err) {
    handleError(res, err);
  }
};

const deleteItem = async (req, res) => {
  try {
    const item = await Item.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json({ message: "Item deleted" });
  } catch (err) {
    handleError(res, err);
  }
};

module.exports = { createItem, getItems, updateItem, deleteItem };