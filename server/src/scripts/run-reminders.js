require("node:dns").setServers(["8.8.8.8", "8.8.4.4"]);
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const sendReminders = require("../services/reminder.service");

connectDB()
  .then(sendReminders)
  .catch((err) => console.error(err.message))
  .finally(() => mongoose.disconnect());    