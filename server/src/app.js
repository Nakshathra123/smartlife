const express = require("express");
const helmet = require("helmet");
const authRoutes = require("./routes/auth.routes");
const itemRoutes = require("./routes/item.routes");

const app = express();

app.use(helmet());
app.use(express.json({ limit: "10kb" }));
app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);

app.get("/", (req, res) => {
  res.send("SmartLife server is running");
});

module.exports = app;