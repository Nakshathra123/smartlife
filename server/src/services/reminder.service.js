const Item = require("../models/item.model");
require("../models/user.model");
const sendMail = require("./mail.service");

const DAY = 86400000;

const sendReminders = async () => {
  const today = Date.parse(new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }));
  const items = await Item.find({
    expiryDate: { $gte: today, $lte: today + 7 * DAY },
  }).populate("user", "name email");

  let sent = 0;
  for (const item of items) {
    const days = Math.round((item.expiryDate - today) / DAY);
    const done = days === 0 ? item.remindedDue : item.remindedWeek;
    if (done || !item.user) continue;

    try {
      await sendMail({
        to: item.user.email,
        subject: `SmartLife reminder: ${item.title}`,
        text: [
          `Hi ${item.user.name},`,
          `"${item.title}" (${item.category}) is ${days === 0 ? "due today" : `due in ${days} day(s)`}.`,
          `Date: ${item.expiryDate.toLocaleDateString("en-IN", { timeZone: "UTC" })}`,
          item.notes ? `Details: ${item.notes}` : "",
        ].join("\n"),
      });
      const flags = days === 0 ? { remindedDue: true, remindedWeek: true } : { remindedWeek: true };
      await Item.updateOne({ _id: item._id }, flags);
      sent++;
    } catch (err) {
      console.error("Reminder error:", err.message);
    }
  }
  console.log(`Reminders sent: ${sent}`);
};

module.exports = sendReminders;