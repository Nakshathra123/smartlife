// Temporary network workaround: remove before deploying
const dns = require("node:dns");
if (process.env.NODE_ENV !== "production") dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/db");
const cron = require("node-cron");
const sendReminders = require("./src/services/reminder.service");
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
        const check = () => sendReminders().catch((err) => console.error(err.message));
    cron.schedule("0 8 * * *", check, { timezone: "Asia/Kolkata" });
    check();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

startServer();