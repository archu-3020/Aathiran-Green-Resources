
const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
require("dotenv").config();
const app = express();
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD,
  },
});
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  })
);

app.use(express.json({ limit: "20kb" }));

// Backend health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Aathiran Green Resources backend is running",
  });
});

// Receive customer enquiries
app.post("/api/quote", async (req, res) => {
  const {
    name,
    phone,
    email,
    service,
    units,
    solarSize,
    message,
  } = req.body || {};

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof phone !== "string" ||
    !phone.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Name and phone number are required.",
    });
  }

  try {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.QUOTE_RECEIVER,
    replyTo: email || undefined,
    subject: "New Solar Quote Enquiry - Aathiran Green Resources",
    text: `
Name: ${name}
Phone: ${phone}
Email: ${email || "Not provided"}
Service: ${service || "Not provided"}
Monthly EB Units: ${units || "Not provided"}
Solar Size: ${solarSize || "Not provided"}
Message: ${message || "Not provided"}
    `,
  });

  return res.status(200).json({
    success: true,
    message: "Quote submitted and email sent successfully.",
  });

} catch (error) {
  console.error("Email error:", error);

  return res.status(500).json({
    success: false,
    message: "Email could not be sent.",
  });
}
  
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
