const sendMail = async ({ to, subject, text }) => {
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": process.env.BREVO_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      sender: { name: "SmartLife", email: process.env.SENDER_EMAIL },
      to: [{ email: to }],
      subject,
      textContent: text,
    }),
  });

  if (!response.ok) {
    throw new Error(`Email failed (${response.status}): ${await response.text()}`);
  }
};

module.exports = sendMail;